-- 初始化测评数据
-- 注意：此脚本会在应用启动时自动执行，请确保表结构已创建

-- 清空现有数据（如果需要）
-- DELETE FROM answer;
-- DELETE FROM assessment_result;
-- DELETE FROM option;
-- DELETE FROM question;
-- DELETE FROM assessment;

-- 插入默认用户账号
-- 注意：密码是"password"的BCrypt加密形式
INSERT INTO users (id, username, password, nickname, role, created_at)
VALUES 
(1, 'admin', '$2a$10$yfIhoI4Pt6vBkTVJ6ztWxeK7KUElIzKrNp1Hz4GepCYi4xRgGyiYm', '管理员', 'ROLE_ADMIN', NOW()),
(2, 'user', '$2a$10$yfIhoI4Pt6vBkTVJ6ztWxeK7KUElIzKrNp1Hz4GepCYi4xRgGyiYm', '测试用户', 'ROLE_USER', NOW())
ON DUPLICATE KEY UPDATE username = username;

-- 插入测评数据
INSERT INTO assessment (id, title, description, type, estimated_time, image_url, created_at)
VALUES 
(1, '抑郁自评量表(SDS)', '抑郁自评量表(Self-Rating Depression Scale, SDS)是由William WK Zung于1965年编制，用于评定有抑郁症状的患者的主观感受及症状严重程度。', '情绪评估', 10, '/images/assessments/sds.png', NOW())
ON DUPLICATE KEY UPDATE title = title;

INSERT INTO assessment (id, title, description, type, estimated_time, image_url, created_at)
VALUES 
(2, '焦虑自评量表(SAS)', '焦虑自评量表(Self-Rating Anxiety Scale, SAS)是由William WK Zung于1971年编制，用于评定焦虑症状的严重程度。', '情绪评估', 10, '/images/assessments/sas.png', NOW())
ON DUPLICATE KEY UPDATE title = title;

INSERT INTO assessment (id, title, description, type, estimated_time, image_url, created_at)
VALUES 
(3, '匹兹堡睡眠质量指数(PSQI)', '匹兹堡睡眠质量指数(Pittsburgh Sleep Quality Index, PSQI)是由Buysse等人于1989年编制，用于评定睡眠质量。', '生理评估', 15, '/images/assessments/psqi.png', NOW())
ON DUPLICATE KEY UPDATE title = title;

-- 插入SDS量表问题
INSERT INTO question (id, assessment_id, content, type, question_order, created_at)
VALUES 
(1, 1, '我感到情绪沮丧，郁闷', '单选', 1, NOW()),
(2, 1, '我感到早晨心情最好', '单选', 2, NOW()),
(3, 1, '我要哭或想哭', '单选', 3, NOW()),
(4, 1, '我晚上睡眠不好', '单选', 4, NOW()),
(5, 1, '我吃得跟平常一样多', '单选', 5, NOW())
ON DUPLICATE KEY UPDATE content = content;

-- 插入SDS量表选项
INSERT INTO option (id, question_id, content, value, option_order, created_at)
VALUES 
(1, 1, '很少或没有', 1, 1, NOW()),
(2, 1, '有时', 2, 2, NOW()),
(3, 1, '经常', 3, 3, NOW()),
(4, 1, '绝大部分或全部时间', 4, 4, NOW()),

(5, 2, '很少或没有', 4, 1, NOW()),
(6, 2, '有时', 3, 2, NOW()),
(7, 2, '经常', 2, 3, NOW()),
(8, 2, '绝大部分或全部时间', 1, 4, NOW()),

(9, 3, '很少或没有', 1, 1, NOW()),
(10, 3, '有时', 2, 2, NOW()),
(11, 3, '经常', 3, 3, NOW()),
(12, 3, '绝大部分或全部时间', 4, 4, NOW()),

(13, 4, '很少或没有', 1, 1, NOW()),
(14, 4, '有时', 2, 2, NOW()),
(15, 4, '经常', 3, 3, NOW()),
(16, 4, '绝大部分或全部时间', 4, 4, NOW()),

(17, 5, '很少或没有', 4, 1, NOW()),
(18, 5, '有时', 3, 2, NOW()),
(19, 5, '经常', 2, 3, NOW()),
(20, 5, '绝大部分或全部时间', 1, 4, NOW())
ON DUPLICATE KEY UPDATE content = content;

-- 插入SAS量表问题
INSERT INTO question (id, assessment_id, content, type, question_order, created_at)
VALUES 
(6, 2, '我感到比平常更加紧张和焦虑', '单选', 1, NOW()),
(7, 2, '我无缘无故地感到害怕', '单选', 2, NOW()),
(8, 2, '我容易心烦意乱或感到恐慌', '单选', 3, NOW()),
(9, 2, '我感到我的身体好像被分成几块', '单选', 4, NOW()),
(10, 2, '我感到一切都很好，不会有什么不幸的事情发生', '单选', 5, NOW())
ON DUPLICATE KEY UPDATE content = content;

-- 插入SAS量表选项
INSERT INTO option (id, question_id, content, value, option_order, created_at)
VALUES 
(21, 6, '很少或没有', 1, 1, NOW()),
(22, 6, '有时', 2, 2, NOW()),
(23, 6, '经常', 3, 3, NOW()),
(24, 6, '绝大部分或全部时间', 4, 4, NOW()),

(25, 7, '很少或没有', 1, 1, NOW()),
(26, 7, '有时', 2, 2, NOW()),
(27, 7, '经常', 3, 3, NOW()),
(28, 7, '绝大部分或全部时间', 4, 4, NOW()),

(29, 8, '很少或没有', 1, 1, NOW()),
(30, 8, '有时', 2, 2, NOW()),
(31, 8, '经常', 3, 3, NOW()),
(32, 8, '绝大部分或全部时间', 4, 4, NOW()),

(33, 9, '很少或没有', 1, 1, NOW()),
(34, 9, '有时', 2, 2, NOW()),
(35, 9, '经常', 3, 3, NOW()),
(36, 9, '绝大部分或全部时间', 4, 4, NOW()),

(37, 10, '很少或没有', 4, 1, NOW()),
(38, 10, '有时', 3, 2, NOW()),
(39, 10, '经常', 2, 3, NOW()),
(40, 10, '绝大部分或全部时间', 1, 4, NOW())
ON DUPLICATE KEY UPDATE content = content;

-- 插入PSQI量表问题
INSERT INTO question (id, assessment_id, content, type, question_order, created_at)
VALUES 
(11, 3, '在过去一个月中，你通常几点钟上床睡觉？', '填空', 1, NOW()),
(12, 3, '在过去一个月中，你每晚通常需要多长时间才能入睡？', '单选', 2, NOW()),
(13, 3, '在过去一个月中，你通常几点钟起床？', '填空', 3, NOW()),
(14, 3, '在过去一个月中，你每晚通常实际睡几个小时？', '填空', 4, NOW()),
(15, 3, '在过去一个月中，你的睡眠质量总体评价如何？', '单选', 5, NOW())
ON DUPLICATE KEY UPDATE content = content;

-- 插入PSQI量表选项
INSERT INTO option (id, question_id, content, value, option_order, created_at)
VALUES 
(41, 12, '≤15分钟', 0, 1, NOW()),
(42, 12, '16-30分钟', 1, 2, NOW()),
(43, 12, '31-60分钟', 2, 3, NOW()),
(44, 12, '>60分钟', 3, 4, NOW()),

(45, 15, '很好', 0, 1, NOW()),
(46, 15, '较好', 1, 2, NOW()),
(47, 15, '较差', 2, 3, NOW()),
(48, 15, '很差', 3, 4, NOW())
ON DUPLICATE KEY UPDATE content = content;