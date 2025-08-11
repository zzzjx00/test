/**
 * 全局配置文件
 * 用于管理应用的各种配置项
 */

// 开发环境配置
const devConfig = {
  // 是否使用云函数
  useCloudFunction: true,
  
  // 是否启用调试模式
  debug: true,
  
  // 是否使用模拟数据
  useMockData: false,
  
  // 版本信息
  version: '0.1.0-dev'
};

// 生产环境配置
const prodConfig = {
  // 是否使用云函数
  useCloudFunction: true,
  
  // 是否启用调试模式
  debug: false,
  
  // 是否使用模拟数据
  useMockData: false,
  
  // 版本信息
  version: '1.0.0'
};
/**
 * 全局配置文件
 * 用于管理应用的各种配置项
 */


// 根据环境选择配置
// 小程序环境无法使用process.env，所以我们手动设置
const isDev = true; // 开发阶段设为true，发布时设为false

// 导出配置
module.exports = isDev ? devConfig : prodConfig;