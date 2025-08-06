/**
 * 心理测评服务
 * 负责处理心理测评相关的业务逻辑
 */

// 模拟数据库中的测评量表
const assessments = [
  {
    id: 1,
    title: '老年抑郁量表 (GDS)',
    description: '评估老年人抑郁症状的专业量表',
    time: '5-10分钟',
    questions: 15,
    instructions: '请根据您最近一周的感受回答以下问题，选择"是"或"否"。',
    questionList: [
      { id: 1, text: '您基本上对自己的生活满意吗？', reverseScore: true },
      { id: 2, text: '您是否已放弃了许多活动和兴趣？', reverseScore: false },
      { id: 3, text: '您是否感到生活空虚？', reverseScore: false },
      { id: 4, text: '您是否经常感到厌烦？', reverseScore: false },
      { id: 5, text: '您是否大部分时间心情愉快？', reverseScore: true },
      { id: 6, text: '您是否害怕会有不好的事情发生在您身上？', reverseScore: false },
      { id: 7, text: '您是否大部分时间感到幸福？', reverseScore: true },
      { id: 8, text: '您是否经常感到无助？', reverseScore: false },
      { id: 9, text: '您是否宁愿呆在家里而不愿出去做新鲜事？', reverseScore: false },
      { id: 10, text: '您是否认为您比大多数人有更多的记忆问题？', reverseScore: false },
      { id: 11, text: '您认为现在活着很美好吗？', reverseScore: true },
      { id: 12, text: '您是否感到自己现在的处境没有价值？', reverseScore: false },
      { id: 13, text: '您是否感到精力充沛？', reverseScore: true },
      { id: 14, text: '您是否感到自己的处境没有希望？', reverseScore: false },
      { id: 15, text: '您是否认为大多数人比您过得好？', reverseScore: false }
    ],
    options: [
      { value: 1, label: '是' },
      { value: 0, label: '否' }
    ],
    resultRanges: [
      { min: 0, max: 4, level: '正常范围', description: '您的得分在正常范围内，表明您目前没有明显的抑郁症状。' },
      { min: 5, max: 8, level: '轻度抑郁', description: '您的得分表明可能存在轻度抑郁症状，建议关注自己的情绪变化。' },
      { min: 9, max: 11, level: '中度抑郁', description: '您的得分表明可能存在中度抑郁症状，建议咨询专业心理医生。' },
      { min: 12, max: 15, level: '重度抑郁', description: '您的得分表明可能存在重度抑郁症状，强烈建议尽快寻求专业心理医生的帮助。' }
    ]
  },
  {
    id: 2,
    title: '老年焦虑量表 (GAI)',
    description: '评估老年人焦虑症状的专业量表',
    time: '5-10分钟',
    questions: 20,
    instructions: '请根据您最近一周的感受回答以下问题，选择"同意"或"不同意"。',
    questionList: [
      { id: 1, text: '我担心很多事情', reverseScore: false },
      { id: 2, text: '我很难做决定', reverseScore: false },
      { id: 3, text: '我经常感到坐立不安', reverseScore: false },
      { id: 4, text: '我很难放松', reverseScore: false },
      { id: 5, text: '我经常感到不安', reverseScore: false },
      { id: 6, text: '我经常感到神经紧张', reverseScore: false },
      { id: 7, text: '我经常担心可能会发生的事情', reverseScore: false },
      { id: 8, text: '我认为自己是一个担心的人', reverseScore: false },
      { id: 9, text: '我不能停止担心', reverseScore: false },
      { id: 10, text: '我经常为一些小事担心', reverseScore: false },
      { id: 11, text: '我经常感到紧张', reverseScore: false },
      { id: 12, text: '我经常感到烦躁', reverseScore: false },
      { id: 13, text: '我经常感到惊恐', reverseScore: false },
      { id: 14, text: '我担心事情会出错', reverseScore: false },
      { id: 15, text: '我经常感到害怕', reverseScore: false },
      { id: 16, text: '我担心自己的健康', reverseScore: false },
      { id: 17, text: '我担心自己的财务状况', reverseScore: false },
      { id: 18, text: '我担心自己的未来', reverseScore: false },
      { id: 19, text: '我经常感到心慌', reverseScore: false },
      { id: 20, text: '我经常感到恐惧', reverseScore: false }
    ],
    options: [
      { value: 1, label: '同意' },
      { value: 0, label: '不同意' }
    ],
    resultRanges: [
      { min: 0, max: 4, level: '正常范围', description: '您的得分在正常范围内，表明您目前没有明显的焦虑症状。' },
      { min: 5, max: 8, level: '轻度焦虑', description: '您的得分表明可能存在轻度焦虑症状，建议关注自己的情绪变化。' },
      { min: 9, max: 14, level: '中度焦虑', description: '您的得分表明可能存在中度焦虑症状，建议咨询专业心理医生。' },
      { min: 15, max: 20, level: '重度焦虑', description: '您的得分表明可能存在重度焦虑症状，强烈建议尽快寻求专业心理医生的帮助。' }
    ]
  },
  {
    id: 3,
    title: '生活质量量表 (WHOQOL-BREF)',
    description: '评估生活质量的世界卫生组织量表',
    time: '10-15分钟',
    questions: 26,
    instructions: '以下问题是关于您在过去两周内的感受。请选择最符合您情况的选项。',
    questionList: [
      { id: 1, text: '您如何评价您的生活质量？', domain: '总体' },
      { id: 2, text: '您对自己的健康状况满意吗？', domain: '总体' },
      { id: 3, text: '您认为身体疼痛是否妨碍您做需要做的事情？', domain: '生理健康', reverseScore: true },
      { id: 4, text: '您在日常生活中需要多少医疗照顾？', domain: '生理健康', reverseScore: true },
      { id: 5, text: '您享受生活吗？', domain: '心理健康' },
      { id: 6, text: '您认为自己的生活有意义吗？', domain: '心理健康' },
      { id: 7, text: '您能够集中注意力吗？', domain: '心理健康' },
      { id: 8, text: '您在日常生活中感到安全吗？', domain: '环境' },
      { id: 9, text: '您的物质生活环境（如污染、噪音、气候）健康吗？', domain: '环境' },
      { id: 10, text: '您有足够的精力应付日常生活吗？', domain: '生理健康' },
      { id: 11, text: '您能接受自己的外表吗？', domain: '心理健康' },
      { id: 12, text: '您有足够的金钱满足需要吗？', domain: '环境' },
      { id: 13, text: '您能获得日常生活所需的信息吗？', domain: '环境' },
      { id: 14, text: '您有机会进行休闲活动吗？', domain: '环境' },
      { id: 15, text: '您能够四处走动吗？', domain: '生理健康' },
      { id: 16, text: '您对自己的睡眠满意吗？', domain: '生理健康' },
      { id: 17, text: '您对自己从事日常活动的能力满意吗？', domain: '生理健康' },
      { id: 18, text: '您对自己的工作能力满意吗？', domain: '生理健康' },
      { id: 19, text: '您对自己满意吗？', domain: '心理健康' },
      { id: 20, text: '您对自己的人际关系满意吗？', domain: '社会关系' },
      { id: 21, text: '您对自己的性生活满意吗？', domain: '社会关系' },
      { id: 22, text: '您对朋友的支持满意吗？', domain: '社会关系' },
      { id: 23, text: '您对自己居住地的条件满意吗？', domain: '环境' },
      { id: 24, text: '您对获得医疗服务的便利程度满意吗？', domain: '环境' },
      { id: 25, text: '您对自己的交通状况满意吗？', domain: '环境' },
      { id: 26, text: '您经常有消极感受吗（如情绪低落、绝望、焦虑、抑郁）？', domain: '心理健康', reverseScore: true }
    ],
    options: [
      { value: 1, label: '非常不满意/非常差/完全不' },
      { value: 2, label: '不满意/差/有点不' },
      { value: 3, label: '一般/一般/中等程度' },
      { value: 4, label: '满意/好/比较' },
      { value: 5, label: '非常满意/非常好/完全' }
    ],
    resultRanges: [
      { min: 26, max: 60, level: '较差生活质量', description: '您的生活质量评分较低，建议关注影响生活质量的各个方面，并寻求改善。' },
      { min: 61, max: 95, level: '中等生活质量', description: '您的生活质量处于中等水平，有些方面可能需要改善。' },
      { min: 96, max: 130, level: '良好生活质量', description: '您的生活质量良好，请继续保持健康的生活方式。' }
    ],
    domains: [
      { name: '生理健康', questions: [3, 4, 10, 15, 16, 17, 18] },
      { name: '心理健康', questions: [5, 6, 7, 11, 19, 26] },
      { name: '社会关系', questions: [20, 21, 22] },
      { name: '环境', questions: [8, 9, 12, 13, 14, 23, 24, 25] },
      { name: '总体', questions: [1, 2] }
    ]
  }
];

// 模拟数据库中的测评结果
let assessmentResults = [
  {
    id: 1,
    userId: 'user123',
    assessmentId: 1,
    date: '2023-06-15',
    score: 2,
    maxScore: 15,
    level: '正常范围',
    description: '您的得分在正常范围内，表明您目前没有明显的抑郁症状。',
    answers: [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0]
  },
  {
    id: 2,
    userId: 'user123',
    assessmentId: 2,
    date: '2023-05-20',
    score: 8,
    maxScore: 20,
    level: '轻度焦虑',
    description: '您的得分表明可能存在轻度焦虑症状，建议关注自己的情绪变化。',
    answers: [1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0]
  }
];

// 自增ID计数器
let nextResultId = 3;

class AssessmentService {
  /**
   * 获取所有可用的心理测评量表
   * @returns {Promise<Array>} - 测评量表列表
   */
  async getAssessmentList() {
    // 返回简化版的测评列表，不包含问题详情
    return assessments.map(assessment => ({
      id: assessment.id,
      title: assessment.title,
      description: assessment.description,
      time: assessment.time,
      questions: assessment.questions
    }));
  }

  /**
   * 根据ID获取特定测评的详细信息
   * @param {number} id - 测评ID
   * @returns {Promise<Object|null>} - 测评详情
   */
  async getAssessmentById(id) {
    const assessment = assessments.find(a => a.id === id);
    return assessment || null;
  }

  /**
   * 计算测评结果
   * @param {number} assessmentId - 测评ID
   * @param {Array} answers - 用户答案
   * @param {string} userId - 用户ID
   * @returns {Promise<Object>} - 测评结果
   */
  async calculateResult(assessmentId, answers, userId) {
    const assessment = await this.getAssessmentById(assessmentId);
    
    if (!assessment) {
      throw new Error('未找到指定的测评');
    }
    
    // 计算得分
    let score = 0;
    for (let i = 0; i < answers.length; i++) {
      const question = assessment.questionList[i];
      const answer = answers[i];
      
      // 处理反向计分的问题
      if (question.reverseScore) {
        // 对于二分量表（如GDS、GAI）
        if (assessment.options.length === 2) {
          score += answer === 0 ? 1 : 0;
        } 
        // 对于多分量表（如WHOQOL-BREF）
        else {
          score += (assessment.options.length - answer);
        }
      } else {
        score += answer;
      }
    }
    
    // 确定结果级别
    const resultRange = assessment.resultRanges.find(
      range => score >= range.min && score <= range.max
    );
    
    // 创建结果对象
    const result = {
      id: nextResultId++,
      userId,
      assessmentId,
      date: new Date().toISOString().split('T')[0],
      score,
      maxScore: assessment.questions,
      level: resultRange.level,
      description: resultRange.description,
      answers
    };
    
    // 如果是WHOQOL-BREF，计算各领域得分
    if (assessmentId === 3) {
      result.domainScores = this.calculateDomainScores(assessment, answers);
    }
    
    // 保存结果
    assessmentResults.push(result);
    
    return result;
  }

  /**
   * 计算WHOQOL-BREF各领域得分
   * @param {Object} assessment - 测评对象
   * @param {Array} answers - 用户答案
   * @returns {Array} - 各领域得分
   */
  calculateDomainScores(assessment, answers) {
    const domainScores = [];
    
    for (const domain of assessment.domains) {
      let domainScore = 0;
      let maxScore = domain.questions.length * 5; // 每题最高5分
      
      for (const questionIndex of domain.questions) {
        const question = assessment.questionList[questionIndex - 1];
        const answer = answers[questionIndex - 1];
        
        if (question.reverseScore) {
          domainScore += (assessment.options.length - answer);
        } else {
          domainScore += answer;
        }
      }
      
      // 转换为0-100分
      const normalizedScore = Math.round((domainScore / maxScore) * 100);
      
      domainScores.push({
        name: domain.name,
        score: normalizedScore
      });
    }
    
    return domainScores;
  }

  /**
   * 获取用户的测评历史记录
   * @param {string} userId - 用户ID
   * @returns {Promise<Array>} - 历史记录列表
   */
  async getUserHistory(userId) {
    const userResults = assessmentResults.filter(result => result.userId === userId);
    
    // 为每个结果添加测评标题
    const resultsWithTitle = await Promise.all(userResults.map(async result => {
      const assessment = await this.getAssessmentById(result.assessmentId);
      return {
        ...result,
        title: assessment ? assessment.title : '未知测评'
      };
    }));
    
    // 按日期降序排序
    return resultsWithTitle.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  /**
   * 根据ID获取特定测评结果
   * @param {number} resultId - 结果ID
   * @returns {Promise<Object|null>} - 测评结果
   */
  async getResultById(resultId) {
    const result = assessmentResults.find(r => r.id === resultId);
    
    if (!result) {
      return null;
    }
    
    // 获取测评详情
    const assessment = await this.getAssessmentById(result.assessmentId);
    
    return {
      ...result,
      assessmentTitle: assessment ? assessment.title : '未知测评',
      assessmentDescription: assessment ? assessment.description : '',
      questions: assessment ? assessment.questionList : []
    };
  }
}

module.exports = new AssessmentService();