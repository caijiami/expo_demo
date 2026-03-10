import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Modal from 'react-native-modal';
import { colors, fontSize, spacing, borderRadius } from '../styles/common';

// 全局弹窗状态管理
const modalState = {
  visible: false,
  title: '',
  message: '',
  type: 'alert',
  confirmText: '确定',
  cancelText: '取消',
  onConfirm: () => {},
  onCancel: () => {},
  onClose: () => {},
};

let modalUpdateCallback = null;

// 全局弹窗组件
const GlobalModal = () => {
  const [state, setState] = useState(modalState);

  // 更新弹窗状态的回调
  React.useEffect(() => {
    modalUpdateCallback = setState;
  }, []);

  const handleConfirm = useCallback(() => {
    state.onConfirm();
    setState({ ...state, visible: false });
  }, [state]);

  const handleCancel = useCallback(() => {
    state.onCancel();
    setState({ ...state, visible: false });
  }, [state]);

  const handleClose = useCallback(() => {
    state.onClose();
    setState({ ...state, visible: false });
  }, [state]);

  return (
    <Modal
      isVisible={state.visible}
      transparent
      animationIn="fadeIn"
      animationOut="fadeOut"
      backdropOpacity={0.5}
      onBackdropPress={handleClose}
      onBackButtonPress={handleClose}
      avoidKeyboard
      style={styles.modal}
    >
      <View style={styles.modalContent}>
        {state.title && <Text style={styles.modalTitle}>{state.title}</Text>}
        {state.message && <Text style={styles.modalMessage}>{state.message}</Text>}
        <View style={styles.modalActions}>
          {state.type === 'confirm' && (
            <TouchableOpacity style={[styles.modalButton, styles.modalCancelButton]} onPress={handleCancel}>
              <Text style={styles.modalCancelText}>{state.cancelText}</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={[styles.modalButton, styles.modalConfirmButton]} onPress={handleConfirm}>
            <Text style={styles.modalConfirmText}>{state.confirmText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    width: '80%',
    maxWidth: 320,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    marginBottom: spacing.md,
    textAlign: 'center',
    color: colors.black,
  },
  modalMessage: {
    fontSize: fontSize.md,
    marginBottom: spacing.lg,
    textAlign: 'center',
    color: colors.gray,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  modalCancelButton: {
    backgroundColor: colors.lightGray,
    marginRight: spacing.sm,
  },
  modalConfirmButton: {
    backgroundColor: colors.primary,
    marginLeft: Platform.OS === 'ios' ? 0 : spacing.sm,
  },
  modalCancelText: {
    color: colors.black,
    fontSize: fontSize.md,
  },
  modalConfirmText: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: 'bold',
  },
});

// 全局弹窗方法
const showAlert = (title, message, confirmText = '确定', onConfirm = () => {}) => {
  if (modalUpdateCallback) {
    modalUpdateCallback({
      visible: true,
      title,
      message,
      type: 'alert',
      confirmText,
      onConfirm,
      onCancel: () => {},
      onClose: () => {},
    });
  }
};

const showConfirm = (title, message, confirmText = '确定', cancelText = '取消', onConfirm = () => {}, onCancel = () => {}) => {
  if (modalUpdateCallback) {
    modalUpdateCallback({
      visible: true,
      title,
      message,
      type: 'confirm',
      confirmText,
      cancelText,
      onConfirm,
      onCancel,
      onClose: () => {},
    });
  }
};

const hideModal = () => {
  if (modalUpdateCallback) {
    modalUpdateCallback({ ...modalState, visible: false });
  }
};

export { GlobalModal, showAlert, showConfirm, hideModal };