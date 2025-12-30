# Vue2 TodoList 项目

一个基于 Vue2 的日常规划记录表单程序，帮助您管理日常任务和待办事项。

## 项目简介

这是一个简单而实用的待办事项管理应用，使用 Vue2 框架构建，具有以下功能：

- ✅ 添加新的待办事项
- ✅ 标记任务完成/未完成
- ✅ 删除待办事项
- ✅ 本地存储数据持久化
- ✅ 任务统计功能

---

## 开发指南

请按照以下步骤一步步完成项目开发：

### 第一步：环境准备

#### 1.1 安装 Node.js

1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 LTS（长期支持）版本
3. 运行安装程序，按默认选项安装
4. 验证安装：

```bash
node -v
npm -v
```

如果显示版本号，说明安装成功。

#### 1.2 安装 Vue CLI（可选）

如果您想使用 Vue CLI 创建项目：

```bash
npm install -g @vue/cli
```

> **注意**：本项目将使用简单的 HTML + CDN 方式引入 Vue2，无需 Vue CLI。

---

### 第二步：创建项目结构

在项目根目录下创建以下文件结构：

```
Vue2 TodoList/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # Vue 应用逻辑
└── README.md           # 项目文档
```

#### 2.1 创建文件夹

```bash
mkdir css js
```

#### 2.2 创建必要文件

- 创建 `index.html`
- 创建 `css/style.css`
- 创建 `js/app.js`

---

### 第三步：编写 HTML 结构

在 `index.html` 中编写以下内容：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vue2 TodoList - 日常规划</title>
    <!-- 引入样式文件 -->
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div id="app">
        <div class="todo-container">
            <h1>📝 日常规划</h1>
            
            <!-- 输入区域 -->
            <div class="input-section">
                <input 
                    type="text" 
                    v-model="newTodo" 
                    @keyup.enter="addTodo"
                    placeholder="请输入待办事项..."
                >
                <button @click="addTodo">添加</button>
            </div>
            
            <!-- 任务列表 -->
            <ul class="todo-list">
                <li v-for="(todo, index) in todos" :key="index" :class="{ completed: todo.done }">
                    <input type="checkbox" v-model="todo.done">
                    <span>{{ todo.text }}</span>
                    <button class="delete-btn" @click="removeTodo(index)">删除</button>
                </li>
            </ul>
            
            <!-- 统计信息 -->
            <div class="stats" v-if="todos.length > 0">
                <span>总计: {{ todos.length }} 项</span>
                <span>已完成: {{ completedCount }} 项</span>
                <span>未完成: {{ todos.length - completedCount }} 项</span>
            </div>
            
            <!-- 空状态提示 -->
            <div class="empty-state" v-if="todos.length === 0">
                <p>暂无待办事项，快来添加吧！</p>
            </div>
        </div>
    </div>
    
    <!-- 引入 Vue2 CDN -->
    <script src="https://cdn.jsdelivr.net/npm/vue@2.7.14/dist/vue.js"></script>
    <!-- 引入应用逻辑 -->
    <script src="js/app.js"></script>
</body>
</html>
```

---

### 第四步：编写 CSS 样式

在 `css/style.css` 中编写以下内容：

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Microsoft YaHei', Arial, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    padding: 20px;
}

.todo-container {
    max-width: 500px;
    margin: 0 auto;
    background: white;
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

h1 {
    text-align: center;
    color: #333;
    margin-bottom: 20px;
}

.input-section {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.input-section input {
    flex: 1;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 5px;
    font-size: 16px;
    transition: border-color 0.3s;
}

.input-section input:focus {
    outline: none;
    border-color: #667eea;
}

.input-section button {
    padding: 12px 25px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
}

.input-section button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.todo-list {
    list-style: none;
}

.todo-list li {
    display: flex;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #eee;
    transition: background-color 0.3s;
}

.todo-list li:hover {
    background-color: #f9f9f9;
}

.todo-list li.completed span {
    text-decoration: line-through;
    color: #999;
}

.todo-list li input[type="checkbox"] {
    width: 20px;
    height: 20px;
    margin-right: 15px;
    cursor: pointer;
}

.todo-list li span {
    flex: 1;
    font-size: 16px;
}

.delete-btn {
    padding: 5px 15px;
    background: #ff6b6b;
    color: white;
    border: none;
    border-radius: 3px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s;
}

.todo-list li:hover .delete-btn {
    opacity: 1;
}

.delete-btn:hover {
    background: #ee5a5a;
}

.stats {
    display: flex;
    justify-content: space-around;
    padding: 15px;
    background: #f5f5f5;
    border-radius: 5px;
    margin-top: 20px;
    font-size: 14px;
    color: #666;
}

.empty-state {
    text-align: center;
    padding: 40px;
    color: #999;
}
```

---

### 第五步：编写 Vue 应用逻辑

在 `js/app.js` 中编写以下内容：

```javascript
new Vue({
    el: '#app',
    data: {
        newTodo: '',
        todos: []
    },
    computed: {
        // 计算已完成的任务数量
        completedCount() {
            return this.todos.filter(todo => todo.done).length;
        }
    },
    methods: {
        // 添加新的待办事项
        addTodo() {
            const text = this.newTodo.trim();
            if (text) {
                this.todos.push({
                    text: text,
                    done: false
                });
                this.newTodo = '';
                this.saveTodos();
            }
        },
        // 删除待办事项
        removeTodo(index) {
            this.todos.splice(index, 1);
            this.saveTodos();
        },
        // 保存到本地存储
        saveTodos() {
            localStorage.setItem('vue2-todos', JSON.stringify(this.todos));
        },
        // 从本地存储加载
        loadTodos() {
            const saved = localStorage.getItem('vue2-todos');
            if (saved) {
                this.todos = JSON.parse(saved);
            }
        }
    },
    watch: {
        // 监听 todos 变化，自动保存
        todos: {
            handler() {
                this.saveTodos();
            },
            deep: true
        }
    },
    created() {
        // 组件创建时加载数据
        this.loadTodos();
    }
});
```

---

### 第六步：预览项目

#### 方法一：直接打开 HTML 文件

双击 `index.html` 文件，在浏览器中打开即可预览。

#### 方法二：使用 Live Server（推荐）

1. 在 VS Code 中安装 "Live Server" 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"
4. 浏览器会自动打开并实时刷新

#### 方法三：使用 Python 简易服务器

```bash
# Python 3
python -m http.server 8080

# 然后访问 http://localhost:8080
```

#### 方法四：使用 Node.js 服务器

```bash
# 安装 http-server
npm install -g http-server

# 启动服务器
http-server

# 访问 http://localhost:8080
```

---

## 功能说明

| 功能 | 描述 |
|------|------|
| 添加任务 | 在输入框输入内容，按回车或点击"添加"按钮 |
| 完成任务 | 点击任务前的复选框 |
| 删除任务 | 鼠标悬停在任务上，点击"删除"按钮 |
| 数据持久化 | 自动保存到浏览器本地存储 |

---

## 项目扩展建议

完成基础功能后，您可以尝试添加以下功能：

1. **任务分类** - 添加标签或分类功能
2. **截止日期** - 为任务设置截止时间
3. **优先级** - 设置任务优先级（高/中/低）
4. **搜索过滤** - 搜索和筛选任务
5. **批量操作** - 全选、批量删除、清除已完成
6. **主题切换** - 添加深色/浅色主题切换

---

## 技术栈

- **Vue.js 2.7.14** - 渐进式 JavaScript 框架
- **HTML5** - 页面结构
- **CSS3** - 样式和动画
- **LocalStorage** - 本地数据存储

---

## 许可证

MIT License

---

## 下一步

准备好开始了吗？请按照上述步骤依次创建文件，我会在每一步为您提供帮助！

如果您已准备好，请告诉我："开始第二步"，我将帮您创建项目文件结构。