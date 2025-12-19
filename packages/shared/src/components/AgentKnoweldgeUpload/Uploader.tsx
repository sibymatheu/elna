import {
  Box,
  Button,
  chakra,
  Flex,
  Icon,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { useId, useRef, useState, type ChangeEvent } from "react";
import { FaUpload } from "react-icons/fa6";
import { Document } from "@langchain/core/documents";
import { CharacterTextSplitter } from "@langchain/textsplitters";

import {
  ACCEPTED_MIME_TYPES,
  ALLOWED_EXTENSIONS,
  MAX_FILE_SIZE,
  MAXIMUM_ALLOWED_UPLOAD_SIZE,
} from "../../const/attachments";
import {
  documentLoader,
  fixNewlines,
  formatFileSize,
  getFileExtension,
  mergeHyphenatedWords,
  removeMultipleNewlines,
} from "@core/utils";

import { ToastTypes, type AttachmentUploadStatus } from "@core/types";
import { useKnoweldgeUploader } from "../../hooks/useKnoweldgeUploader";
import { useParams } from "@tanstack/react-router";
import { FilePreview } from "./FilePreview";
import {
  useToast,
  useWalletState,
  useWizardStatUpdate,
  AnalyticsType,
} from "../../hooks";
import { getAccess } from "../../utils/getAccess";

export const Uploader: React.FC<{ onComplete: () => void }> = ({
  onComplete,
}) => {
  const id = useId();
  const { id: ID } = useParams({ from: "/agent/$id" });
  const [files, setFiles] = useState<Array<File>>([]);
  const [uploadStatus, set] = useState<Array<AttachmentUploadStatus>>([]);
  const { principalId } = useWalletState();
  const { showToast } = useToast();
  const { mutate: updateStat } = useWizardStatUpdate(ID);
  const {
    isOpen: isUploading,
    onOpen,
    onClose,
  } = useDisclosure({ defaultIsOpen: !1 });
  const JWT = useRef<string>("");
  const { mutationFn: upload } = useKnoweldgeUploader();
  const isAlreadySelected = (file: File): boolean => {
    if (!files.length) return false;

    return files.some(
      (existingFile) =>
        existingFile.name === file.name &&
        existingFile.size === file.size &&
        existingFile.lastModified === file.lastModified
    );
  };

  const [size, setSize] = useState<number>(0);
  const applyFilter = (files: Array<File>) => {
    return files.filter((file) => {
      const ext = getFileExtension(file.name);

      return (
        ALLOWED_EXTENSIONS.indexOf(ext) > -1 &&
        file.size <= MAX_FILE_SIZE &&
        !isAlreadySelected(file)
      );
    });
  };
  const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      let files = Array.from(event.target.files);
      if (files.length > 0) {
        files = applyFilter(files);
        if (files.length > 0) {
          let fileSize = size;
          const filterd = files.filter((file) => {
            if (fileSize + file.size <= MAXIMUM_ALLOWED_UPLOAD_SIZE) {
              fileSize += file.size;
              return !0;
            }
            return !1;
          });
          setSize(() => fileSize);
          if (files.length !== filterd.length) {
            showToast({
              title: "",
              message: `Files can be uploaded up to a maximum size of ${formatFileSize(MAXIMUM_ALLOWED_UPLOAD_SIZE)}.`,
            });
          }
          setFiles((prev) => [...prev, ...filterd]);
        }
      }
      event.target.value = "";
    }
  };

  const deleteByIndex = (indexToDelete: number) => {
    const size = files[indexToDelete].size ?? 0;
    setFiles((prevItems) =>
      prevItems.filter((_, index) => index !== indexToDelete)
    );
    setSize((prev) => prev - size);
  };

  const cleanUpDocument = (documents: any) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return documents.map((document: any) => {
      const mergeHyphenated = mergeHyphenatedWords(document.pageContent);
      const newlineFix = fixNewlines(mergeHyphenated);
      const cleanedText = removeMultipleNewlines(newlineFix);
      return new Document({
        metadata: document.metadata,
        pageContent: cleanedText,
      });
    });
  };
  const getChunks = async (document: Document<Record<string, any>>[]) => {
    const splitter = new CharacterTextSplitter({
      separator: " ",
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    const output = await splitter.splitDocuments(document);
    return output;
  };
  const startUpload = async (index: number) => {
    const fileToUpload = files[index];
    const doc = await documentLoader(fileToUpload);
    const cleanedDoc = cleanUpDocument(doc);
    const chunks = await getChunks(cleanedDoc);
    try {
      await upload({
        documents: chunks,
        file_name: fileToUpload.name,
        index_name: ID,
        token: JWT.current,
        total_files: files.length,
      });

      sync(index + 1, index, 1);
    } catch {
      sync(index + 1, index, 0);
    }
  };
  const sync = (index: number, prevIndex: number = 0, status: number = 0) => {
    if (!files[index]) {
      onClose();
      updateStat(AnalyticsType.knowledge);
      onComplete();
      return;
    }

    set((prev) => {
      const arr = [...prev, { status: -1, attempt: 1 }];
      arr[prevIndex] = {
        status,
        attempt: 1,
      };
      return arr;
    });

    startUpload(index);
  };

  const onClickHandler = async () => {
    onOpen();
    getAccess(principalId)
      .then((jwt) => {
        JWT.current = jwt;
        sync(0);
      })
      .catch(() => {
        onClose();
        showToast({
          title: "Error",
          message: "Failed to get server access",
          type: ToastTypes.error,
        });
      });
  };

  return (
    <Flex w="100%" direction={"column"}>
      <Box w="100%">
        <Flex
          as="label"
          htmlFor={id}
          borderRadius={8}
          bg="theme.background"
          w="100%"
          border={"dashed 1px"}
          borderColor={"theme.dark.100"}
          justifyContent={"center"}
          alignItems={"center"}
          direction={"column"}
          p={5}
          data-group
          cursor={"pointer"}
          _hover={{
            opacity: 0.9,
          }}
        >
          <Flex
            transition={"all ease .2s"}
            _groupHover={{
              color: "theme.green.500",
            }}
          >
            <chakra.span>Select document</chakra.span>
            <Icon mx={2} as={FaUpload} />
          </Flex>
          <Flex fontSize={12} textAlign={"center"}>
            Allowed to upload {ALLOWED_EXTENSIONS.join(",")} files and maximum
            size of {formatFileSize(MAXIMUM_ALLOWED_UPLOAD_SIZE)}
          </Flex>
          <Box
            as="input"
            accept={ACCEPTED_MIME_TYPES.join(",")}
            display={"none"}
            type="file"
            id={id}
            multiple
            onChange={onChangeHandler}
          />
        </Flex>
      </Box>
      <Box w="100%">
        {files.length > 0 && (
          <>
            <Flex mt={4} fontWeight={"bold"} mb={2}>
              Selected Files
            </Flex>
            <Flex direction={"column"}>
              {files.map((file, index) => {
                return (
                  <FilePreview
                    key={file.name}
                    file={file}
                    index={index}
                    onDelete={deleteByIndex}
                    isUploading={isUploading}
                  />
                );
              })}
            </Flex>

            <Flex
              alignItems={"center"}
              justifyContent={"center"}
              fontSize={12}
              opacity={0.5}
            >
              Size : {formatFileSize(size)}
            </Flex>
          </>
        )}

        {isUploading && (
          <Flex
            borderTop={"solid 1px"}
            borderTopColor={"#242424"}
            py={3}
            pb={0}
            alignItems={"center"}
            color={"theme.green.500"}
            justifyContent={"center"}
          >
            <Spinner size={"sm"} />
            {!uploadStatus.length && (
              <chakra.span ml={2}>Getting access to server</chakra.span>
            )}
            {uploadStatus.length > 0 && (
              <chakra.span ml={2}>
                Uploading document {uploadStatus.length} of {files.length}
              </chakra.span>
            )}
          </Flex>
        )}

        <Flex mt={4} mb={4}>
          <Button
            variant={"light"}
            isDisabled={!files.length || isUploading}
            w="100%"
            onClick={onClickHandler}
          >
            Upload
          </Button>
        </Flex>
      </Box>
    </Flex>
  );
};
