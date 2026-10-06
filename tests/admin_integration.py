"""Browser contract tests for the Barn platform API (requires Python Playwright)."""
import copy
import json
import os
import re
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('ADMIN_TEST_URL', 'http://127.0.0.1:5173')
PREFIX = '/api/v1/platform'
STAMP = '2026-10-01T10:00:00.000000Z'
ADMIN = {'id': 1, 'name': 'Test Admin', 'email': 'admin@example.test', 'roles': ['super-admin'], 'permissions': ['view-users', 'view-barns', 'view-transactions', 'view-withdrawals', 'view-roles', 'view-admins'], 'created_at': STAMP}
USER = {'id': 'user-1', 'first_name': 'Ada', 'last_name': 'Okafor', 'full_name': 'Ada Okafor', 'email': 'ada@example.test', 'phone': None, 'email_verified': True, 'phone_verified': False, 'kyc_verified': False, 'deleted_at': None, 'created_at': STAMP, 'wallet_balance': '12000', 'total_contributions': '5000', 'barns_count': 1, 'recent_transactions': []}
BARN = {'id': 'barn-1', 'name': 'Community Fund', 'username': 'community', 'type': 'public', 'target_amount': 50000, 'balance': 10000, 'total_contributions': 15000, 'status': 'active', 'description': 'Community support', 'beneficiary_type': 'personal', 'creator': {'id': 'user-1', 'name': 'Ada Okafor', 'email': 'ada@example.test'}, 'backup_admin': None, 'created_at': STAMP, 'end_date': None, 'is_closed': False, 'is_time_bound': False, 'contributors_count': 1, 'contributions': []}
TRANSACTION = {'id': 'tx-1', 'type': 'credit', 'channel': None, 'amount': 5000, 'status': 'completed', 'description': 'Funding', 'user': None, 'barn': None, 'created_at': STAMP}
PAYOUT = {'id': 'pay-1', 'reference': 'TEST-PAY-1', 'status': 'pending', 'total_amount': 5100, 'charge': 100, 'amount_credited': 5000, 'provider': None, 'user': None, 'created_at': STAMP}
ROLE = {'id': 1, 'name': 'support', 'guard_name': 'admin', 'permissions': ['view-users']}
DASHBOARD = {'metrics': {'users': {'total': 21, 'active': 20, 'inactive': 1}, 'barns': {'total': 4, 'public': {'count': 3, 'value': 150000}, 'private': {'count': 1, 'value': 50000}}}, 'chart': {'months': ['Jan', 'Feb', 'Mar'], 'datasets': [{'label': 'User Registrations', 'data': [1, 2, 3]}, {'label': 'Barns Created', 'data': [0, 1, 3]}, {'label': 'Total Contributions', 'data': [0, 5000, 10000]}]}}


def run():
    state = {'admin': copy.deepcopy(ADMIN), 'user': copy.deepcopy(USER), 'barn': copy.deepcopy(BARN), 'payout': copy.deepcopy(PAYOUT), 'role': copy.deepcopy(ROLE), 'expire': False, 'forbidden': False, 'network': False}
    requests = []
    errors = []
    unexpected = []

    def respond(route, data=None, status=200, message='Success'):
        route.fulfill(status=status, content_type='application/json', body=json.dumps({'success': status < 400, 'status': 'success' if status < 400 else 'error', 'message': message, 'data': data}))

    def handle(route):
        request = route.request
        parsed = urlparse(request.url)
        path = parsed.path.removeprefix(PREFIX)
        params = parse_qs(parsed.query)
        method = request.method
        body = request.post_data_json if request.post_data else {}
        requests.append((method, parsed.path, params, body))
        assert request.headers.get('accept') == 'application/json'
        if path == '/login':
            if body.get('password') == 'invalid':
                return respond(route, {'reason': 'Invalid email or password.'}, 401, 'Invalid credentials.')
            return respond(route, {'token': 'fixture-token', 'admin': state['admin']})
        assert request.headers.get('authorization') == 'Bearer fixture-token'
        if state['expire']:
            return respond(route, None, 401, 'Unauthenticated.')
        if path == '/profile':
            if method == 'PUT':
                if 'password' in body:
                    assert body['password'] == body['password_confirmation']
                else:
                    state['admin'].update(body)
            return respond(route, state['admin'])
        if path == '/logout':
            assert method == 'POST'
            return respond(route)
        if path == '/dashboard':
            return respond(route, DASHBOARD)
        if path == '/permissions':
            return respond(route, {'users': ['view-users', 'edit-users'], 'barns': ['view-barns']})
        if path == '/roles':
            if method == 'POST':
                assert isinstance(body['permissions'][0], str)
                state['role'].update(body)
                return respond(route, state['role'], 201)
            return respond(route, [state['role'], {'id': 2, 'name': 'super-admin', 'guard_name': 'admin', 'permissions': ADMIN['permissions']}])
        if path == '/roles/1':
            if method == 'PUT':
                assert set(body) == {'name'}
                state['role']['name'] = body['name']
            return respond(route, state['role'])
        if path == '/roles/1/permissions':
            assert method == 'POST'
            state['role']['permissions'] = body['permissions']
            return respond(route, state['role'])
        if path == '/admins':
            if method == 'POST':
                assert body['password'] == body['password_confirmation']
                assert body['roles'] == ['support']
                return respond(route, {**state['admin'], **body, 'id': 2}, 201)
            return respond(route, [state['admin']])
        if path == '/admins/1':
            return respond(route, state['admin'])
        if path == '/admins/1/roles':
            assert method == 'POST'
            state['admin']['roles'] = body['roles']
            return respond(route, state['admin'])
        if path == '/management/barns/barn-1/toggle-status':
            assert method == 'POST'
            state['barn']['status'] = 'inactive'
            return respond(route, state['barn'])
        if path in ['/management/payouts/pay-1/approve', '/management/payouts/pay-1/reject']:
            assert method == 'POST'
            state['payout']['status'] = 'successful' if path.endswith('approve') else 'failed'
            return respond(route, state['payout'])
        if path == '/management/users/user-1/restore':
            assert method == 'POST'
            state['user']['deleted_at'] = None
            return respond(route, state['user'])
        if path == '/management/users/user-1':
            if method == 'PUT':
                if body['email'] == 'duplicate@example.test':
                    return respond(route, {'errors': {'email': ['This email is already in use.']}}, 422, 'Validation Failed')
                state['user'].update(body)
                state['user']['full_name'] = f"{body['first_name']} {body['last_name']}"
            if method == 'DELETE':
                state['user']['deleted_at'] = STAMP
                return respond(route)
            return respond(route, state['user'])
        resources = {'users': state['user'], 'barns': state['barn'], 'transactions': TRANSACTION, 'payouts': state['payout']}
        for resource, item in resources.items():
            if path == f'/management/{resource}':
                if state['network']:
                    return route.abort('failed')
                if state['forbidden']:
                    return respond(route, None, 403, 'Access forbidden')
                page_no = int(params.get('page', ['1'])[0])
                items = [] if params.get('search') == ['no-match'] else [item]
                if resource == 'users':
                    status = params.get('status', ['active'])[0]
                    if (status == 'active' and item['deleted_at']) or (status == 'deleted' and not item['deleted_at']):
                        items = []
                if resource == 'users' and page_no == 2:
                    items = [{**item, 'id': 'user-2', 'first_name': 'Emeka', 'full_name': 'Emeka Okafor'}]
                return respond(route, {'items': items, 'pagination': {'total': 21, 'per_page': 20, 'current_page': page_no, 'last_page': 2, 'has_more': page_no < 2}})
            if path == f'/management/{resource}/{item["id"]}':
                return respond(route, item)
        unexpected.append((method, parsed.path))
        respond(route, None, 404, 'Unexpected test endpoint')

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, channel="chromium")
        context = browser.new_context(viewport={'width': 1440, 'height': 1000})
        context.route('**/api/**', handle)
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))

        def label(name):
            return page.get_by_label(re.compile('^' + re.escape(name) + r'(?:\s*\*)?$'))

        def visit(path):
            print('Checking', path, flush=True)
            page.goto(BASE + path)
            page.wait_for_load_state('networkidle')

        visit('/barns')
        expect(page).to_have_url(BASE + '/login')
        label('Email').fill(ADMIN['email'])
        label('Password').fill('invalid')
        page.locator('button[type="submit"]').click()
        expect(page.get_by_text('Invalid email or password.', exact=True)).to_be_visible()
        expect(page).to_have_url(BASE + '/login')
        label('Password').fill('fixture-password')
        page.locator('button[type="submit"]').click()
        expect(page.get_by_text('Total Users', exact=True)).to_be_visible()
        expect(page.get_by_text('21', exact=True)).to_be_visible()
        assert page.locator('canvas').count() == 1
        page.screenshot(path='/tmp/barn-dashboard.png', full_page=True)
        page.reload()
        expect(page.get_by_text('Total Users', exact=True)).to_be_visible()

        visit('/users')
        expect(page.get_by_role('cell', name='Ada Okafor', exact=True)).to_be_visible()
        page.get_by_role('button', name='Next', exact=True).click()
        expect(page.get_by_text('Page 2 of 2')).to_be_visible()
        expect(page.get_by_role('cell', name='Emeka Okafor', exact=True)).to_be_visible()
        label('Search').fill('no-match')
        expect(page.get_by_text('No results found')).to_be_visible()
        expect(page.get_by_text('Page 1 of 2')).to_be_visible()
        assert any(params.get('search') == ['no-match'] and params['page'] == ['1'] for _, path, params, _ in requests if path.endswith('/users'))
        visit('/users/user-1')
        label('first name').fill('Adaeze')
        label('phone').fill('08000000000')
        label('email').fill('duplicate@example.test')
        page.get_by_role('button', name='Save changes').click()
        expect(page.get_by_text('This email is already in use.')).to_be_visible()
        label('email').fill('ada@example.test')
        label('phone').fill('08000000000')
        page.get_by_role('button', name='Save changes').click()
        expect(page.get_by_role('heading', name='Adaeze Okafor')).to_be_visible()
        page.once('dialog', lambda dialog: dialog.accept())
        page.get_by_role('button', name='Deactivate user').click()
        expect(page).to_have_url(BASE + '/users')
        expect(page.get_by_text('No results found')).to_be_visible()
        label('Status').click()
        page.get_by_role('option', name='deleted', exact=True).click()
        expect(page.get_by_role('button', name='Restore user')).to_be_visible()
        page.get_by_role('button', name='Restore user').click()
        expect(page.get_by_text('No results found')).to_be_visible()
        label('Status').click()
        page.get_by_role('option', name='active', exact=True).click()
        expect(page.get_by_role('link', name='View details')).to_be_visible()

        visit('/barns')
        expect(page.get_by_role('cell', name='Community Fund', exact=True)).to_be_visible()
        visit('/barns/barn-1')
        page.get_by_role('button', name='Deactivate barn').click()
        expect(page.get_by_role('button', name='Activate barn')).to_be_visible()
        visit('/transactions')
        expect(page.get_by_role('cell', name='completed', exact=True)).to_be_visible()
        with page.expect_request(lambda request: '/management/transactions?' in request.url and 'min_amount=100' in request.url):
            label('Minimum amount (NGN)').fill('100')
            label('Minimum amount (NGN)').press('Tab')
        page.wait_for_load_state('networkidle')
        assert any(params.get('min_amount') == ['100'] for _, path, params, _ in requests if path.endswith('/transactions'))
        visit('/transactions/tx-1')
        expect(page.get_by_role('heading', name='Transaction details')).to_be_visible()

        visit('/payouts')
        expect(page.get_by_role('cell', name='TEST-PAY-1')).to_be_visible()
        visit('/payouts/pay-1')
        page.get_by_role('button', name='Approve payout').click()
        expect(page.get_by_text('successful', exact=True)).to_be_visible()
        expect(page.get_by_role('button', name='Approve payout')).to_have_count(0)
        state['payout']['status'] = 'pending'
        visit('/payouts/pay-1')
        label('Rejection reason (optional)').fill('Test rejection')
        page.get_by_role('button', name='Reject payout').click()
        expect(page.get_by_text('failed', exact=True)).to_be_visible()

        visit('/roles')
        expect(page.get_by_role('cell', name='support', exact=True)).to_be_visible()
        visit('/roles/new')
        label('Role name').fill('reviewer')
        label('view-users').check()
        page.get_by_role('button', name='Save role').click()
        expect(page).to_have_url(BASE + '/roles')
        visit('/roles/1')
        label('Role name').fill('reviewer-updated')
        label('edit-users').check()
        page.get_by_role('button', name='Save role').click()
        expect(page).to_have_url(BASE + '/roles')
        assert state['role']['permissions'] == ['view-users', 'edit-users']
        assert state['role']['name'] == 'reviewer-updated'
        state['role']['name'] = 'support'
        visit('/teams')
        expect(page.get_by_role('cell', name='Test Admin', exact=True)).to_be_visible()
        visit('/teams/new')
        label('Name').fill('New Admin')
        label('Email').fill('new@example.test')
        label('Password').fill('new-test-password')
        label('Confirm password').fill('new-test-password')
        page.get_by_role('combobox').click()
        page.get_by_role('option', name='support', exact=True).click()
        page.keyboard.press('Escape')
        page.get_by_role('button', name='Create admin').click()
        expect(page).to_have_url(BASE + '/teams')
        visit('/teams/1')
        page.get_by_role('combobox').click()
        page.get_by_role('option', name='support', exact=True).click()
        page.keyboard.press('Escape')
        page.get_by_role('button', name='Save roles').click()
        expect(page.get_by_text('super-admin, support', exact=True)).to_be_visible()

        visit('/settings')
        label('Name').fill('Updated Admin')
        page.get_by_role('button', name='Save profile').click()
        expect(page.get_by_text('Updated Admin', exact=True)).to_be_visible()
        label('New password').fill('updated-password')
        label('Confirm new password').fill('updated-password')
        page.get_by_role('button', name='Change password').click()
        expect(label('New password')).to_have_value('')

        state['forbidden'] = True
        visit('/users')
        expect(page.get_by_text('Access forbidden')).to_be_visible()
        state['forbidden'] = False
        page.get_by_role('button', name='Try again').click()
        expect(page.get_by_role('cell', name='Adaeze Okafor')).to_be_visible()
        state['network'] = True
        visit('/barns')
        expect(page.get_by_text('Unable to reach the API. Please try again.')).to_be_visible()
        state['network'] = False
        page.get_by_role('button', name='Try again').click()
        expect(page.get_by_role('cell', name='Community Fund')).to_be_visible()

        state['expire'] = True
        visit('/transactions')
        expect(page).to_have_url(BASE + '/login')
        assert page.evaluate('localStorage.getItem("token")') is None
        assert page.evaluate('localStorage.getItem("user")') is None
        state['expire'] = False
        label('Email').fill(ADMIN['email'])
        label('Password').fill('fixture-password')
        page.locator('button[type="submit"]').click()
        expect(page.get_by_text('Total Users', exact=True)).to_be_visible()
        page.get_by_role('button', name='Admin account').click()
        page.get_by_role('menuitem', name='Log out').click()
        expect(page).to_have_url(BASE + '/login')
        assert any(method == 'POST' and path.endswith('/logout') for method, path, _, _ in requests)
        assert page.evaluate('localStorage.getItem("token")') is None
        page.evaluate('localStorage.setItem("token", "broken-json"); localStorage.setItem("user", "broken-json")')
        visit('/')
        expect(page).to_have_url(BASE + '/login')
        assert not errors, errors
        assert not unexpected, unexpected
        browser.close()
    print(f'Passed admin browser integration checks ({len(requests)} API requests).')


if __name__ == '__main__':
    run()
