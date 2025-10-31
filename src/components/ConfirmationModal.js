import React from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton
} from '@coreui/react'

const ConfirmationModal = ({
  visible,
  onClose,
  onConfirm,
  title = 'Confirmation',
  message = 'Are you sure?',
  confirmText = 'Yes',
  cancelText = 'Cancel',
  confirmColor = 'primary',
  cancelColor = 'secondary'
}) => {
  return (
    <CModal
      alignment="center"
      visible={visible}
      onClose={onClose}
      backdrop="static"
    >
      <CModalHeader>
        <CModalTitle>{title}</CModalTitle>
      </CModalHeader>
      <CModalBody>{message}</CModalBody>
      <CModalFooter>
        <CButton color={cancelColor} variant="outline" onClick={onClose}>
          {cancelText}
        </CButton>
        <CButton color={confirmColor} onClick={onConfirm}>
          {confirmText}
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default ConfirmationModal
