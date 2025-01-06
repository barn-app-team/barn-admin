import { useEffect, useState } from "react";
import FBCard from "../../components/Core/FBCard";
import FBButton from "../../components/Utilities/FBButton";
import FBInput from "../../components/Utilities/FBInput";
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from "../../services/setting";
import { notifications } from "@mantine/notifications";
import Loading from "../../components/Loading";

const AppSettings = () => {
  const [appSettings, setAppSettings] = useState<any | null>(null);
  const { data, isLoading, refetch } = useGetSettingsQuery();
  const [updateSettings, { isLoading: loadingUpdate }] =
    useUpdateSettingsMutation();

  useEffect(() => {
    if (data) {
      setAppSettings(data.data.app_setting);
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAppSettings((prevSettings: any) => ({
      ...prevSettings,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await updateSettings(appSettings).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "Settings updated successfully",
      });

      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error updating settings",
      });
    }
  };

  if (isLoading || appSettings === null) {
    return <Loading />;
  }

  return (
    <div>
      <FBCard className="!w-full">
        <form className="space-y-10" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <FBInput
              label="Site Title"
              name="app_name"
              value={appSettings.app_name}
              onChange={handleChange}
            />
            <FBInput
              label="Currency"
              name="currency"
              value={appSettings.currency}
              onChange={handleChange}
            />
            <FBInput
              label="Office Address"
              name="office_address"
              value={appSettings.office_address}
              onChange={handleChange}
            />
            <FBInput
              label="Vendor Charge"
              name="vendor_charge"
              value={appSettings.vendor_charge}
              onChange={handleChange}
            />
            <div className="grid lg:grid-cols-2 gap-10">
              <FBInput
                label="Contact Email Address"
                name="contact_email_address"
                value={appSettings.contact_email_address}
                onChange={handleChange}
              />
              <FBInput
                label="Contact Phone Number"
                name="contact_phone_number"
                value={appSettings.contact_phone_number}
                onChange={handleChange}
              />
            </div>
            <FBInput
              label="Copyright"
              name="copyright"
              value={appSettings.copyright}
              onChange={handleChange}
            />
            <FBInput
              label="Distance Radius"
              name="distance_radius"
              value={appSettings.distance_radius}
              onChange={handleChange}
            />
          </div>

          <FBButton
            className="w-full"
            size="lg"
            type="submit"
            loading={loadingUpdate}
          >
            Update
          </FBButton>
        </form>
      </FBCard>
    </div>
  );
};

export default AppSettings;
