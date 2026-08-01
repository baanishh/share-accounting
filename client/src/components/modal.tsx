"use client";

import React from "react";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";

export type HeaderDetails = {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
};

export default function CommonModal({
  modalBody,
  headerDetails,
  modalFooter,
  isOpen,
  onOpenChange,
  baseClass = ``,
  bodyWrapperClass = ``,
  bodyWrapperBaseClass = ``,
  footerWrapperClass = ``,
  contentClass = ``,
  headerIconClass = ``,
  headerWrapperClass = ``,
  disableFooter = false,
  wrapperClass = ``,
  enableBackdropClose = true,
  showHeader = true,
  closeButtonClass = ``,
  hideCloseButton = false,
  modalHeader,
}: {
  modalBody: React.ReactNode;
  headerDetails?: HeaderDetails;
  modalFooter: React.ReactNode;
  isOpen: boolean;
  baseClass?: string;
  bodyWrapperClass?: string;
  bodyWrapperBaseClass?: string;
  footerWrapperClass?: string;
  contentClass?: string;
  headerIconClass?: string | undefined;
  headerWrapperClass?: string;
  onOpenChange: (open: boolean) => void;
  disableFooter?: boolean;
  wrapperClass?: string;
  enableBackdropClose?: boolean;
  showHeader?: boolean;
  closeButtonClass?: string;
  hideCloseButton?: boolean;
  modalHeader?: React.ReactNode | undefined;
}) {
  return (
    <>
      {/* <ScrollbarStyle primaryColor={theme_primary_color} /> */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="center"
        size="lg"
        isDismissable={false}
        hideCloseButton={hideCloseButton}
        radius="lg"
        classNames={{
          closeButton: `absolute top-2.5 right-4 text-xl text-black hover:text-slate-600 transition-colors ${closeButtonClass}`,
          base: `rounded-lg max-w-[550px] !m-auto bg-white border border-slate-200 shadow-xl ${baseClass}`,
          body: `${bodyWrapperBaseClass}`,
          wrapper: `bg-black/50 ${wrapperClass} p-3`,
          backdrop: `bg-black/50`,
        }}
      >
        <ModalContent className={`${contentClass}`}>
          <>
            {showHeader && (
              <ModalHeader
                className={`flex flex-col gap-1 bg-slate-50 border-b border-slate-200 px-6 py-5 rounded-t-lg ${headerWrapperClass}`}
              >
                {modalHeader ? (
                  modalHeader
                ) : (
                  <div className="flex flex-col gap-3">
                    {headerDetails?.icon && (
                      <div>
                        <div
                          className={`w-[44px] h-[44px] bg-blue-50 border border-blue-100 flex justify-center items-center rounded-lg ${headerIconClass}`}
                        >
                          {headerDetails?.icon}
                        </div>
                      </div>
                    )}
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold text-[22px] leading-[28px] tracking-tight text-main-text">
                        {headerDetails?.title}
                      </p>
                      <p className="font-normal text-[14px] leading-[20px] text-slate-500">
                        {headerDetails?.description}
                      </p>
                    </div>
                  </div>
                )}
              </ModalHeader>
            )}
            <ModalBody className={`bg-[#ededed] px-6 py-5 ${bodyWrapperClass}`}>
              {modalBody}
            </ModalBody>
            {!disableFooter && (
              <ModalFooter
                className={`bg-slate-50 border-t border-slate-200 px-6 py-4 rounded-b-lg ${footerWrapperClass}`}
              >
                {modalFooter}
              </ModalFooter>
            )}
          </>
        </ModalContent>
      </Modal>
    </>
  );
}
