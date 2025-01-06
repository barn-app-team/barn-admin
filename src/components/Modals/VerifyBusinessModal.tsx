import { Divider, Modal } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import React from "react";
import { Link } from "react-router-dom";
import { useVerifyKycMutation } from "../../services/userApi";
import FBButton from "../Utilities/FBButton";
import FBInput from "../Utilities/FBInput";

type VerifyBusinessModalProps = {
  opened: boolean;
  close: () => void;
  kyc: any;
  refetch: () => void;
};

const VerifyBusinessModal: React.FC<VerifyBusinessModalProps> = ({
  opened,
  close,
  kyc,
  refetch,
}) => {
  const [verifyKyc, { isLoading }] = useVerifyKycMutation();
  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const res = await verifyKyc({ kyc_id: kyc.id }).unwrap();
      notifications.show({
        color: "green",
        message: res?.data?.message || "Business verified successfully",
      });

      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error verifying business",
      });
    }
  };

  const isPdf = kyc.cac_certificate?.toLowerCase().endsWith(".pdf");

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-semibold text-xl text-center">Verify Business</h2>
      <Link
        to="https://search.cac.gov.ng/list"
        target="_blank"
        rel="noopener noreferrer"
        className="text-end block text-sm mt-4 underline text-[var(--primary-color)]"
      >
        Search CAC list
      </Link>

      <Divider className="my-6" />

      <div className="pb-2">
        <form action="" className="space-y-6" onSubmit={submitHandler}>
          <div className="">
            <label className="mantine-InputWrapper-label mantine-TextInput-label mantine-nwm3v3">
              CAC Certificate
            </label>

            <div className="flex justify-center mt-2">
              <div>
                {isPdf ? (
                  <div>
                    <iframe
                      src={`${kyc.cac_certificate}#view=FitH&toolbar=0&navpanes=0`}
                      height="250"
                      className="pointer-events-none w-[250px]"
                      style={{
                        border: "none",
                        margin: "0",
                        padding: "0",
                        overflow: "hidden",
                      }}
                    />

                    <div className="flex items-center p-6 border shadow rounded-b-xl">
                      <FBButton>
                        <a
                          href={kyc.cac_certificate}
                          download="CAC_Certificate.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Certificate
                        </a>
                      </FBButton>
                    </div>
                  </div>
                ) : (
                  <div className="border p-2 w-fit">
                    <img
                      src={kyc?.cac_certificate}
                      alt="CAC Certificate"
                      className="h-[300px]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <FBInput label="CAC Number" value={kyc.cac_number} readOnly />

          {kyc.cac_verified === 0 && (
            <FBButton
              size="lg"
              className="!w-[-webkit-fill-available] rounded-lg"
              type="submit"
              loading={isLoading}
            >
              Verify
            </FBButton>
          )}
        </form>
      </div>
    </Modal>
  );
};

export default VerifyBusinessModal;
