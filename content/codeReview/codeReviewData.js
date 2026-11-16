/* ==========================================================================
   CYBER HASHIRA ACADEMY — Source Code Review Academy Dataset
   In-depth code auditing challenges with 7-part criteria across Python, JS, PHP
   Adheres to Specification 16
   ========================================================================== */

export const CODE_REVIEW_CHALLENGES = [
  {
    id: 'cr_py_django_sqli',
    language: 'Python',
    framework: 'Django',
    titleFa: 'تزریق SQL در فراخوانی متد خام extra() در جنگو',
    titleEn: 'SQL Injection in Django raw extra() Queryset',
    difficulty: 'Intermediate',
    vulnerableCode: `# Django View: search_orders
from django.shortcuts import render
from .models import Order

def search_orders(request):
    query = request.GET.get('q', '')
    # آسیب‌پذیری: الحاق مستقیم رشته در متد extra بدون استفاده از params
    orders = Order.objects.extra(
        where=["order_notes LIKE '%%%s%%'" % query]
    )
    return render(request, 'orders.html', {'orders': orders})
`,
    explanationFa: 'متد extra() در جنگو اجازه درج شروط خام SQL را می‌دهد. با استفاده از عملگر قالب‌بندی رشته پایتون (%)، ورودی کنترل‌نشده کاربر مستقیما در متن کوئری مفسر دیتابیس تزریق می‌شود و امکان استخراج سایر جداول را فراهم می‌آورد.',
    preconditionsFa: 'دسترسی کلاینت به پارامتر q در درخواست GET و عدم استفاده از WAF سخت‌گیرانه.',
    riskAnalysisFa: 'شدت: High (CVSS: 8.5) — افشای کلیه جداول، سوابق کاربران و اطلاعات محرمانه پایگاه داده.',
    correctedCode: `# Django View: search_orders (Secured)
from django.shortcuts import render
from .models import Order

def search_orders(request):
    query = request.GET.get('q', '')
    # اصلاح استاندارد: استفاده از ORM بومی جنگو با فیلتر امن icontains
    orders = Order.objects.filter(order_notes__icontains=query)
    
    # یا در صورت اجبار به استفاده از extra، حتما با پارامتر مقید:
    # orders = Order.objects.extra(where=["order_notes LIKE %s"], params=['%' + query + '%'])
    return render(request, 'orders.html', {'orders': orders})
`,
    verificationFa: 'ارسال پی‌لود `\' UNION SELECT 1, password_hash, 3 FROM auth_user--` در نسخه اصلاح‌شده صرفا به عنوان یک عبارت متنی عادی برای جستجو در نظر گرفته شده و هیچ خطای ساختاری تولید نمی‌کند.',
    regressionTest: `def test_search_orders_sqli_resilience():
    client = Client()
    response = client.get('/orders/?q=test\\' OR 1=1--')
    assert response.status_code == 200
    assert len(response.context['orders']) == 0 # بدون افشای داده‌های غیرمجاز
`
  },
  {
    id: 'cr_node_express_nosqli',
    language: 'JavaScript',
    framework: 'Node.js / Express / MongoDB',
    titleFa: 'تزریق NoSQL و دور زدن احراز هویت در Mongoose/MongoDB',
    titleEn: 'NoSQL Operator Injection in Express / MongoDB Login',
    difficulty: 'Intermediate',
    vulnerableCode: `// Express Login Route
const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  // آسیب‌پذیری: پذیرش شیء مستقیم از JSON بدنه درخواست
  // اگر مهاجم مقدار {"username": "admin", "password": {"$ne": ""}} بفرستد:
  const user = await User.findOne({ username, password });
  if (user) {
    req.session.userId = user._id;
    return res.json({ status: 'ok', token: user.generateToken() });
  }
  res.status(401).json({ error: 'Invalid credentials' });
});
`,
    explanationFa: 'مفسر بدنه express.json() آبجکت‌های تودرتوی JSON را می‌پذیرد. اگر کاربر به جای رشته، شیء `{"$ne": ""}` را برای پسورد ارسال کند، کوئری مونگو به صورت "کاربری که رمزش خالی نیست" تفسیر شده و بدون نیاز به دانستن پسورد لاگین انجام می‌شود!',
    preconditionsFa: 'ارسال درخواست با Content-Type: application/json و عدم اعتبارسنجی نوع متغیر (Type Checking).',
    riskAnalysisFa: 'شدت: Critical (CVSS: 9.8) — نفوذ کامل به عنوان هر کاربر دلخواه (Authentication Bypass).',
    correctedCode: `// Express Login Route (Secured)
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  // ۱. اعتبارسنجی صریح نوع داده ورودی (Strict Type Validation)
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Username and password must be plain strings' });
  }

  // ۲. کوئری انحصاری بر اساس نام کاربری
  const user = await User.findOne({ username: String(username) });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // ۳. اعتبارسنجی هش پسورد با bcrypt
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (isMatch) {
    req.session.userId = user._id;
    return res.json({ status: 'ok', token: user.generateToken() });
  }
  res.status(401).json({ error: 'Invalid credentials' });
});
`,
    verificationFa: 'ارسال پی‌لود `{ "username": "admin", "password": { "$gt": "" } }` با خطای ۴۰۰ مواجه شده و عملگرهای مونگو رد می‌شوند.',
    regressionTest: `it('should reject non-string credentials with 400 Bad Request', async () => {
  const res = await request(app)
    .post('/login')
    .send({ username: 'admin', password: { $ne: null } });
  expect(res.status).toBe(400);
});
`
  },
  {
    id: 'cr_py_flask_ssti',
    language: 'Python',
    framework: 'Flask / Jinja2',
    titleFa: 'تزریق قالب سمت سرور (SSTI) در رندر پویای رشته با Jinja2',
    titleEn: 'Server-Side Template Injection (SSTI) via Dynamic Jinja2 Rendering',
    difficulty: 'Advanced',
    vulnerableCode: `# Flask SSTI Controller
from flask import Flask, request, render_template_string

app = Flask(__name__)

@app.route('/hello')
def hello_page():
    name = request.args.get('name', 'Guest')
    # فاجعه امنیتی: الحاق ورودی کاربر به عنوان خود قالب به جای پاس دادن متغیر
    template = f"Hello <h1>{name}</h1>! Welcome to Cyber Hashira."
    return render_template_string(template)
`,
    explanationFa: 'هنگامی که render_template_string روی یک رشته حاوی ورودی کاربر اجرا شود، موتور Jinja2 تگ‌های `{{ ... }}` درون ورودی را ارزیابی می‌کند. مهاجم می‌تواند از طریق پیمایش اشیاء پایتون در متد `__mro__` به کلاس‌های سیستمی دسترسی یافته و دستورات سیستم‌عامل (RCE) را اجرا کند.',
    preconditionsFa: 'دریافت ورودی نام و رندر با render_template_string بدون جداسازی کانتکست داده.',
    riskAnalysisFa: 'شدت: Critical (CVSS: 9.8) — اجرای کد دلخواه روی سرور میزبان (RCE).',
    correctedCode: `# Flask SSTI Controller (Secured)
from flask import Flask, request, render_template_string

app = Flask(__name__)

@app.route('/hello')
def hello_page():
    name = request.args.get('name', 'Guest')
    # اصلاح استاندارد: قالب ثابت است و ورودی صرفا به عنوان متغیر کانتکست پاس می‌شود
    template = "Hello <h1>{{ user_name }}</h1>! Welcome to Cyber Hashira."
    return render_template_string(template, user_name=name)
`,
    verificationFa: 'ارسال ورودی `{{7*7}}` در کد اصلاح‌شده دقیقا همان عبارت متنی `{{7*7}}` را چاپ می‌کند و عدد ۴۹ محاسبه نمی‌شود.',
    regressionTest: `def test_ssti_evaluation_prevented():
    client = app.test_client()
    resp = client.get('/hello?name={{7*7}}')
    assert b"{{ user_name }}" not in resp.data
    assert b"49" not in resp.data
`
  }
];

export function getCodeReviewChallenge(id) {
  return CODE_REVIEW_CHALLENGES.find(c => c.id === id) || null;
}
