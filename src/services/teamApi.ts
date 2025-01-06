import { api } from "./api";

export const teamApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTeamMembers: builder.query<any, { page?: number }>({
      query: ({ page = 1 }) => ({
        url: `/admin/v1/team-members?page=${page}`,
        method: "GET",
      }),
    }),

    getTeamMember: builder.query<any, any>({
      query: (id) => ({
        url: `/admin/v1/team-members/${id}`,
        method: "GET",
      }),
    }),

    inviteTeamMember: builder.mutation<any, any>({
      query: (data) => ({
        url: "/admin/v1/team-members",
        method: "POST",
        body: data,
      }),
    }),

    resendTeamMemberInvite: builder.mutation<any, any>({
      query: (data) => ({
        url: "/admin/v1/team-members/resend",
        method: "POST",
        body: data,
      }),
    }),

    updateTeamMember: builder.mutation<any, any>({
      query: ({ data, id }) => ({
        url: `/admin/v1/team-members/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    updateTeamMemberStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `/admin/v1/team-members/${id}/update-status`,
        method: "PATCH",
        body: data,
      }),
    }),

    deleteTeamMember: builder.mutation({
      query: (id) => ({
        url: `/admin/v1/team-members/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetTeamMembersQuery,
  useInviteTeamMemberMutation,
  useResendTeamMemberInviteMutation,
  useUpdateTeamMemberMutation,
  useUpdateTeamMemberStatusMutation,
  useDeleteTeamMemberMutation,
  useGetTeamMemberQuery,
} = teamApi;
