// JavaScript 基础知识练习

// ============================================
// 一、变量的定义
// ============================================

function demoVariables() {
    // var: 函数作用域，可重复声明（不推荐）
    var name1 = "张三";
    var name1 = "李四"; // 允许重复声明
    
    // let: 块级作用域，不可重复声明
    let age = 25;
    // let age = 30; // 错误：不能重复声明
    
    // const: 常量，声明时必须赋值，之后不能修改
    const PI = 3.14159;
    // PI = 3.14; // 错误：不能重新赋值
    
    // 展示代码
    const codeStr = `// var 声明（函数作用域）
var name1 = "张三";
var name1 = "李四"; // 可重复声明

// let 声明（块级作用域）
let age = 25;
// let age = 30; // 错误：不能重复声明

// const 声明（常量）
const PI = 3.14159;
// PI = 3.14; // 错误：不能重新赋值`;
    document.getElementById('var-demo').textContent = codeStr;
    
    // 执行并显示结果
    const result = `
✓ var name1 = "${name1}"
✓ let age = ${age}
✓ const PI = ${PI}
    
📌 区别：
• var：函数作用域，可重复声明（已弃用）
• let：块级作用域，不可重复声明
• const：块级作用域，声明时必须赋值，不可重新赋值`;
    document.getElementById('var-result').textContent = result;
}

// ============================================
// 二、变量类型
// ============================================

function demoTypes() {
    // 字符串
    const str = "Hello, World!";
    // 数字
    const num = 42;
    const float = 3.14;
    // 布尔
    const bool = true;
    // 空值
    const nullVal = null;
    // 未定义
    let undefinedVal;
    // 对象
    const obj = { name: "小明", age: 18 };
    // 数组
    const arr = [1, 2, 3, 4, 5];
    // Symbol
    const sym = Symbol('唯一标识');
    
    const codeStr = `// 字符串 String
const str = "Hello, World!";

// 数字 Number
const num = 42;
const float = 3.14;

// 布尔 Boolean
const bool = true;

// 空值 Null
const nullVal = null;

// 未定义 Undefined
let undefinedVal;

// 对象 Object
const obj = { name: "小明", age: 18 };

// 数组 Array
const arr = [1, 2, 3, 4, 5];

// Symbol
const sym = Symbol('唯一标识');`;
    document.getElementById('type-demo').textContent = codeStr;
    
    const result = `
✓ str 类型: ${typeof str} = "${str}"
✓ num 类型: ${typeof num} = ${num}
✓ float 类型: ${typeof float} = ${float}
✓ bool 类型: ${typeof bool} = ${bool}
✓ nullVal 类型: ${typeof nullVal} = ${nullVal}
✓ undefinedVal 类型: ${typeof undefinedVal}
✓ obj 类型: ${typeof obj} = ${JSON.stringify(obj)}
✓ arr 类型: ${typeof arr} (Array.isArray: ${Array.isArray(arr)})
✓ sym 类型: ${typeof sym}`;
    document.getElementById('type-result').textContent = result;
}

// ============================================
// 三、表达式
// ============================================

function demoExpressions() {
    // 算术表达式
    const a = 10, b = 3;
    const sum = a + b;       // 加法
    const diff = a - b;      // 减法
    const product = a * b;   // 乘法
    const quotient = a / b;  // 除法
    const remainder = a % b; // 取余
    
    // 比较表达式
    const equal = a == b;      // 相等（宽松）
    const strictEqual = a === b; // 严格相等
    const greater = a > b;     // 大于
    const lessOrEqual = a <= b; // 小于等于
    
    // 逻辑表达式
    const cond1 = true, cond2 = false;
    const andResult = cond1 && cond2; // 逻辑与
    const orResult = cond1 || cond2;  // 逻辑或
    const notResult = !cond1;         // 逻辑非
    
    // 赋值表达式
    let x = 5;
    x += 3;  // 复合赋值
    x++;     // 自增
    x *= 2;  // 复合赋值
    
    const codeStr = `// 算术表达式
const a = 10, b = 3;
const sum = a + b;       // 加法
const diff = a - b;      // 减法
const product = a * b;   // 乘法
const quotient = a / b;  // 除法
const remainder = a % b; // 取余

// 比较表达式
const equal = a == b;      // 相等（宽松）
const strictEqual = a === b; // 严格相等
const greater = a > b;     // 大于

// 逻辑表达式
const andResult = cond1 && cond2; // 逻辑与
const orResult = cond1 || cond2;  // 逻辑或
const notResult = !cond1;         // 逻辑非

// 赋值表达式
let x = 5;
x += 3;  // x = 8
x++;     // x = 9
x *= 2;  // x = 18`;
    document.getElementById('expr-demo').textContent = codeStr;
    
    const result = `
【算术表达式】
  ${a} + ${b} = ${sum}
  ${a} - ${b} = ${diff}
  ${a} * ${b} = ${product}
  ${a} / ${b} = ${quotient}
  ${a} % ${b} = ${remainder}

【比较表达式】
  ${a} == ${b}: ${equal}
  ${a} === ${b}: ${strictEqual}
  ${a} > ${b}: ${greater}

【逻辑表达式】
  true && false: ${andResult}
  true || false: ${orResult}
  !true: ${notResult}

【赋值表达式】
  x 最终值: ${x}`;
    document.getElementById('expr-result').textContent = result;
}

// ============================================
// 四、流程控制
// ============================================

function demoControl() {
    let output = [];
    
    // if-else 条件语句
    const score = 85;
    if (score >= 90) {
        output.push("成绩等级: 优秀");
    } else if (score >= 70) {
        output.push("成绩等级: 良好");
    } else if (score >= 60) {
        output.push("成绩等级: 及格");
    } else {
        output.push("成绩等级: 不及格");
    }
    
    // switch 语句
    const day = 3;
    let dayName;
    switch (day) {
        case 1: dayName = "星期一"; break;
        case 2: dayName = "星期二"; break;
        case 3: dayName = "星期三"; break;
        case 4: dayName = "星期四"; break;
        case 5: dayName = "星期五"; break;
        default: dayName = "周末";
    }
    output.push("今天是: " + dayName);
    
    // for 循环
    let forSum = 0;
    for (let i = 1; i <= 5; i++) {
        forSum += i;
    }
    output.push("1+2+3+4+5 = " + forSum);
    
    // while 循环
    let whileCount = 0;
    while (whileCount < 3) {
        whileCount++;
    }
    output.push("while 循环执行次数: " + whileCount);
    
    // do-while 循环
    let doWhileCount = 0;
    do {
        doWhileCount++;
    } while (doWhileCount < 3);
    output.push("do-while 循环执行次数: " + doWhileCount);
    
    const codeStr = `// if-else 条件语句
const score = 85;
if (score >= 90) {
    console.log("优秀");
} else if (score >= 70) {
    console.log("良好");
} else {
    console.log("需努力");
}

// switch 语句
switch (day) {
    case 1: dayName = "星期一"; break;
    case 2: dayName = "星期二"; break;
    default: dayName = "其他";
}

// for 循环
for (let i = 1; i <= 5; i++) {
    sum += i;
}

// while 循环
while (count < 3) {
    count++;
}

// do-while 循环
do {
    count++;
} while (count < 3);`;
    document.getElementById('control-demo').textContent = codeStr;
    
    document.getElementById('control-result').innerHTML = output.map(item => `• ${item}`).join('\n');
}

// ============================================
// 五、函数
// ============================================

function demoFunctions() {
    // 1. 函数声明
    function greet(name) {
        return "你好, " + name + "!";
    }
    
    // 2. 函数表达式
    const square = function(x) {
        return x * x;
    };
    
    // 3. 箭头函数
    const cube = (x) => x * x * x;
    
    // 4. 带默认参数的函数
    const greetWithDefault = (name = "朋友") => {
        return "你好, " + name + "!";
    };
    
    // 5. 函数作为参数（回调函数）
    const numbers = [1, 2, 3, 4, 5];
    const doubled = numbers.map(n => n * 2);
    
    // 6. 立即执行函数
    const IIFE = (function() {
        return "立即执行函数";
    })();
    
    const codeStr = `// 1. 函数声明
function greet(name) {
    return "你好, " + name;
}

// 2. 函数表达式
const square = function(x) {
    return x * x;
};

// 3. 箭头函数
const cube = (x) => x * x * x;

// 4. 带默认参数的函数
const greetWithDefault = (name = "朋友") => {
    return "你好, " + name;
};

// 5. 回调函数
numbers.map(n => n * 2);

// 6. 立即执行函数 (IIFE)
(function() {
    console.log("立即执行");
})();`;
    document.getElementById('func-demo').textContent = codeStr;
    
    const result = `
【函数声明】greet("小明"): ${greet("小明")}

【函数表达式】square(5): ${square(5)}

【箭头函数】cube(3): ${cube(3)}

【默认参数】greetWithDefault(): ${greetWithDefault()}

【回调函数】[1,2,3,4,5] * 2: ${doubled.join(", ")}

【IIFE】: ${IIFE}`;
    document.getElementById('func-result').textContent = result;
}

// 页面加载时显示所有代码示例
document.addEventListener('DOMContentLoaded', function() {
    demoVariables();
    demoTypes();
    demoExpressions();
    demoControl();
    demoFunctions();
});
