import { Divider, Image, SimpleGrid } from "@mantine/core";
import { Dropzone, FileWithPath, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import { useEffect, useState } from "react";
import FBButton from "./Utilities/FBButton";

import uploadIcon from "../assets/cloud-upload.png";

function ImageDrop(props: {
  setImgValue: (arg0: FileWithPath[]) => void;
  label?: string;
}) {
  const [files, setFiles] = useState<FileWithPath[]>([]);

  const previews = files.map((file, index) => {
    const imageUrl = URL.createObjectURL(file);
    return (
      <Image
        key={index}
        src={imageUrl}
        imageProps={{ onLoad: () => URL.revokeObjectURL(imageUrl) }}
        alt={props.label}
      />
    );
  });

  useEffect(() => {
    props.setImgValue(files);
  });

  return (
    <div className="flex-1">
      <label className="mantine-InputWrapper-label mantine-Select-label mantine-nwm3v3">
        {props.label}
      </label>

      <Dropzone accept={IMAGE_MIME_TYPE} onDrop={setFiles}>
        <div className="space-y-4 py-4">
          <div className="space-y-5 flex flex-col justify-center items-center">
            <div className="bg-[#F0F2F5] p-3 rounded-full w-fit cursor-pointer">
              <img src={uploadIcon} alt="cloud-upload" className="w-[23px]" />
            </div>

            <div className="space-y-1">
              <p className="text-[var(--primary-color)] text-sm font-[500]">
                Click to upload{" "}
                <span className="text-[var(--grey-color-600)]">
                  or drag and drop
                </span>
              </p>
              <p className="font-light text-xs text-[var(--grey-color-400)]">
                SVG, PNG, JPG or GIF (max. 800x400px)
              </p>
            </div>
          </div>

          <Divider
            label="OR"
            labelPosition="center"
            className="text-[var(--grey-color-500)]"
          />

          <div className="flex justify-center items-center">
            <FBButton>Browse Files</FBButton>
          </div>
        </div>
      </Dropzone>

      <SimpleGrid
        cols={4}
        breakpoints={[{ maxWidth: "sm", cols: 1 }]}
        mt={previews.length > 0 ? "xl" : 0}
      >
        {previews}
      </SimpleGrid>
    </div>
  );
}

export default ImageDrop;
