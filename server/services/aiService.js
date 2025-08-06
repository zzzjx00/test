const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

/**
 * AI聊天服务
 * 负责与AI API交互，获取聊天回复
 */
class AiService {
  constructor() {
    // 默认使用模拟模式，除非配置了真实API
    this.useRealApi = process.env.USE_REAL_AI_API === 'true';
    
    if (this.useRealApi) {
      this.apiKey = process.env.AI_API_KEY;
      this.apiUrl = process.env.AI_API_URL;
      
      if (!this.apiKey || !this.apiUrl) {
        console.warn('警告: AI API配置不完整，将使用模拟模式');
        this.useRealApi = false;
      }
    }
  }

  /**
   * 获取AI聊天回复
   * @param {string} message - 用户发送的消息
   * @returns {Promise<Object>} - AI回复对象
   */
  async getChatResponse(message) {
    try {
      // 如果配置了真实API，则调用API
      if (this.useRealApi) {
        return await this.callRealAiApi(message);
      } else {
        // 否则使用模拟回复
        return this.getSimulatedResponse(message);
      }
    } catch (error) {
      console.error('获取AI回复失败:', error);
      throw new Error('无法获取AI回复');
    }
  }

  /**
   * 调用真实的AI API
   * @param {string} message - 用户消息
   * @returns {Promise<Object>} - API响应
   */
  async callRealAiApi(message) {
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          messages: [
            { role: 'user', content: message }
          ],
          max_tokens: 500
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
          }
        }
      );

      // 根据实际API响应格式进行调整
      return {
        content: response.data.choices[0].message.content,
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
      };
    } catch (error) {
      console.error('AI API调用失败:', error);
      // 如果API调用失败，回退到模拟回复
      return this.getSimulatedResponse(message);
    }
  }

  /**
   * 获取模拟的AI回复
   * @param {string} message - 用户消息
   * @returns {Object} - 模拟的回复对象
   */
  getSimulatedResponse(message) {
    // 基于用户输入的简单回复逻辑
    let response;
    
    if (message.includes('你好') || message.includes('您好')) {
      response = '您好！很高兴与您交流。我是您的AI健康助手，有什么可以帮助您的吗？';
    } else if (message.includes('健康') || message.includes('疾病')) {
      response = '保持健康的生活方式非常重要。均衡饮食、规律作息、适当运动是健康的基础。您有具体的健康问题想咨询吗？';
    } else if (message.includes('运动') || message.includes('锻炼')) {
      response = '适当的运动对身心健康都有很大帮助。每周进行150分钟中等强度有氧运动和两次以上的肌肉强化训练是世界卫生组织的建议。';
    } else if (message.includes('饮食') || message.includes('吃')) {
      response = '健康的饮食应当多样化，包含足够的蔬菜水果、全谷物、优质蛋白质，并减少盐、糖和不健康脂肪的摄入。';
    } else if (message.includes('睡眠') || message.includes('失眠')) {
      response = '良好的睡眠对健康至关重要。成年人每晚应保证7-9小时的睡眠。如果您有睡眠问题，可以尝试规律作息、睡前放松、创造舒适的睡眠环境等方法。';
    } else if (message.includes('压力') || message.includes('焦虑') || message.includes('抑郁')) {
      response = '心理健康与身体健康同样重要。适当的压力管理技巧包括冥想、深呼吸、运动和寻求社会支持。如果您感到持续的心理困扰，建议咨询专业心理医生。';
    } else if (message.includes('谢谢') || message.includes('感谢')) {
      response = '不客气！很高兴能帮到您。如果还有其他问题，随时可以向我咨询。';
    } else {
      // 默认回复
      const defaultResponses = [
        '这是个很好的问题。从健康角度来看，保持均衡的生活方式非常重要。',
        '感谢您的分享。健康是我们最宝贵的财富，希望我的建议对您有所帮助。',
        '我理解您的关注。在健康管理方面，预防总是比治疗更重要。',
        '这个话题很有意思。健康不仅是身体没有疾病，还包括心理和社会适应的良好状态。',
        '您提到的情况值得关注。建议您保持良好的生活习惯，定期进行健康检查。'
      ];
      
      response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    return {
      content: response,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
  }
}

module.exports = new AiService();