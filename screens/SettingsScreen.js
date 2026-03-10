import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch } from 'react-native';
import { colors, fontSize, spacing, borderRadius, commonStyles } from '../styles/common';
import { showConfirm } from '../components/Modal';

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  const handleLogout = () => {
    showConfirm(
      '退出登录',
      '确定要退出登录吗？',
      '确定',
      '取消',
      () => {
        // 执行退出登录逻辑
        navigation.navigate('Login');
      }
    );
  };

  const settingsItems = [
    {
      title: '个人信息',
      icon: 'person-outline',
      onPress: () => {},
    },
    {
      title: '账号安全',
      icon: 'lock-closed-outline',
      onPress: () => {},
    },
    {
      title: '通知设置',
      icon: 'notifications-outline',
      rightComponent: (
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: colors.lightGray, true: colors.primary }}
          thumbColor={colors.white}
        />
      ),
    },
    {
      title: '深色模式',
      icon: 'moon-outline',
      rightComponent: (
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: colors.lightGray, true: colors.primary }}
          thumbColor={colors.white}
        />
      ),
    },
    {
      title: '关于我们',
      icon: 'information-circle-outline',
      onPress: () => {},
    },
    {
      title: '隐私政策',
      icon: 'shield-checkmark-outline',
      onPress: () => {},
    },
    {
      title: '用户协议',
      icon: 'document-text-outline',
      onPress: () => {},
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.section}>
          {settingsItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.item}
              onPress={item.onPress}
              disabled={!item.onPress}
            >
              <View style={styles.itemLeft}>
                <Text style={styles.itemTitle}>{item.title}</Text>
              </View>
              {item.rightComponent || (
                <Text style={styles.itemArrow}>›</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
        
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>
        
        <Text style={styles.version}>版本 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    backgroundColor: colors.white,
    marginTop: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: fontSize.md,
    color: colors.black,
  },
  itemArrow: {
    fontSize: fontSize.xl,
    color: colors.gray,
  },
  logoutButton: {
    backgroundColor: colors.white,
    marginTop: spacing.lg,
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: fontSize.md,
    color: colors.danger,
    fontWeight: 'bold',
  },
  version: {
    textAlign: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
    fontSize: fontSize.sm,
    color: colors.gray,
  },
});

export default SettingsScreen;