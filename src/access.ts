/**
 * 权限管理配置文件
 * @see https://umijs.org/docs/max/access#access
 * */
export default function access(
  initialState: { currentUser?: API.CurrentUser } | undefined,
) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin: currentUser && currentUser.access === 'admin',
    canManageUsers:
      currentUser &&
      (currentUser.access === 'admin' || currentUser.access === 'manager'),
    canViewReports:
      currentUser && currentUser.permissions?.includes('view_reports'),
    // 更多权限规则...
  };
}
