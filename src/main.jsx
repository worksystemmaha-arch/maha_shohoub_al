
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
 LayoutDashboard, Users, GraduationCap, BookOpen, Wallet,
 CalendarCheck, ClipboardList, FileBarChart, CalendarDays,
 Settings, Bell, Search, ChevronDown, Plus, ArrowUpLeft,
 Clock3, UserRoundCheck, TrendingUp, MoreHorizontal,
 CircleHelp, ShieldCheck, School, X, CheckCircle2,
 Receipt, QrCode, PanelRightClose, PanelRightOpen,
 Printer, UserCog, Calculator, BookOpenCheck
} from 'lucide-react';
import './style.css';

const grades = [
 'الصف الأول','الصف الثاني','الصف الثالث','الصف الرابع',
 'الصف الخامس','الصف السادس','الصف السابع','الصف الثامن',
 'الصف التاسع','تمهيدي','الأول ثانوي','الثاني ثانوي',
 'الثالث ثانوي'
];

const fees = [
 1200,1200,1200,1300,1300,1400,1500,
 1500,1600,800,2000,2300,2400
];

const subjects = [
 'علوم','جغرافيا','تاريخ','علم اجتماع','إحصاء',
 'تربية وطنية','فيزياء حرارية','فيزياء ميكانيكية',
 'فيزياء كهربائية','قرآن كريم','تربية إسلامية',
 'لغة عربية','لغة إنجليزية','دراسات إسلامية',
 'دراسات أدبية','رياضيات','أحياء','رسم',
 'تقنية معلومات','رياضة','تربية فنية','موسيقى',
 'كيمياء','فلسفة','علم نفس','نحو',
 'كتابة وتعبير وإملاء وخط','قراءة ونصوص'
];

const navGroups = [
 {
  title:'الرئيسية',
  items:[{label:'لوحة التحكم',icon:LayoutDashboard}]
 },
 {
  title:'الإدارة المدرسية',
  items:[
   {label:'شؤون الطلبة',icon:Users},
   {label:'إدارة المعلمين',icon:GraduationCap},
   {label:'الصفوف والشعب',icon:School},
   {label:'المواد الدراسية',icon:BookOpen}
  ]
 },
 {
  title:'الشؤون الأكاديمية',
  items:[
   {label:'الدرجات والنتائج',icon:ClipboardList},
   {label:'الحضور والغياب',icon:CalendarCheck},
   {label:'الجدول الدراسي',icon:CalendarDays}
  ]
 },
 {
  title:'الإدارة المالية',
  items:[{label:'المالية',icon:Wallet}]
 },
 {
  title:'التقارير والإعدادات',
  items:[
   {label:'التقارير والإحصائيات',icon:FileBarChart},
   {label:'السنوات الدراسية',icon:CalendarDays},
   {label:'بوابات المستخدمين و QR',icon:QrCode},
   {label:'المستخدمون والصلاحيات',icon:ShieldCheck},
   {label:'الإعدادات',icon:Settings}
  ]
 }
];

const initialStudents = [
 {id:'STU-2026-001',name:'مريم خالد علي',grade:'الصف التاسع',section:'أ',status:'مبكر'},
 {id:'STU-2026-002',name:'محمد سالم عمر',grade:'الصف الثامن',section:'ب',status:'مبكر'},
 {id:'STU-2026-003',name:'سارة أحمد محمود',grade:'الصف السابع',section:'أ',status:'متأخر'},
 {id:'STU-2026-004',name:'يوسف عبدالسلام علي',grade:'الصف السادس',section:'ج',status:'غائب'},
 {id:'STU-2026-005',name:'نور الدين فتحي',grade:'الصف الخامس',section:'أ',status:'مبكر'}
];

const financeGroups = [
 {
  title:'إدارة الطلاب والتسجيل والترحيل',
  desc:'ملفات الطلاب والرسوم السنوية والترحيل بين الصفوف.',
  icon:Users,
  items:[
   'تسجيل طالب (إضافة وتعديل)',
   'تسجيل الفصول بالأقساط',
   'ترحيل الطلاب للسنة الجديدة',
   'استثناء الراسبين وإرجاع طالب',
   'إيقاف طالب أو حذفه نهائياً',
   'موقوفون عليهم ديون',
   'موقوفون بدون ديون'
  ]
 },
 {
  title:'إدارة الموظفين والرواتب',
  desc:'إدارة المعلمين والإداريين والتخليص والسلف.',
  icon:UserCog,
  items:[
   'تسجيل موظف (معلم / إداري)',
   'إيقاف موظف',
   'تخليص موظف منفرد',
   'تخليص جميع الموظفين',
   'تخليص المعلمين',
   'تخليص الإداريين',
   'سلف الموظفين'
  ]
 },
 {
  title:'العمليات المالية والأقساط والأنشطة',
  desc:'القبض والصرف والإيرادات والأنشطة المدرسية.',
  icon:Calculator,
  items:[
   'تسديد أقساط طالب',
   'الإيرادات اليومية',
   'سحب الإيرادات / النقدية',
   'المصروفات العامة',
   'إضافة نشاط'
  ]
 },
 {
  title:'التقارير والطباعة',
  desc:'كشوف الديون وتقارير تخليص الموظفين.',
  icon:Printer,
  items:[
   'ديون كل طالب',
   'ديون كل فصل',
   'تخليص الموظفين شهرياً'
  ]
 },
 {
  title:'إعدادات النظام والأمان',
  desc:'النسخ الاحتياطي والصلاحيات وإعدادات الطباعة.',
  icon:ShieldCheck,
  items:[
   'نسخ احتياطي واستعادة',
   'تغيير كلمة السر',
   'اسم المسؤول على المطبوعات',
   'إعدادات المنظومة'
  ]
 }
];

function App() {
 const [active,setActive] = useState('لوحة التحكم');
 const [collapsed,setCollapsed] = useState(false);
 const [query,setQuery] = useState('');
 const [showNotifications,setShowNotifications] = useState(false);
 const [showAdd,setShowAdd] = useState(false);
 const [students,setStudents] = useState(initialStudents);
 const [studentName,setStudentName] = useState('');
 const [studentGrade,setStudentGrade] = useState(grades[0]);
 const [toast,setToast] = useState('');
 const [financeAction,setFinanceAction] = useState('');
 const [form,setForm] = useState({
  payer:'',
  receiver:'مدير النظام',
  amount:'',
  year:'2026-2027',
  kind:'رسوم السنة الحالية'
 });

 const filtered = useMemo(
  () => students.filter(s =>
   (s.name+s.id+s.grade).includes(query.trim())
  ),
  [students,query]
 );

 const notify = (message) => {
  setToast(message);
  window.setTimeout(() => setToast(''),3000);
 };

 const addStudent = (e) => {
  e.preventDefault();
  if(!studentName.trim()) return;

  const id = `STU-2026-${String(students.length+1).padStart(3,'0')}`;

  setStudents([
   {
    id,
    name:studentName.trim(),
    grade:studentGrade,
    section:'—',
    status:'مبكر'
   },
   ...students
  ]);

  setStudentName('');
  setShowAdd(false);
  notify('أُضيف الطالب إلى قائمة العرض التجريبية، وسيظهر في شؤون الطلبة');
 };

 const feeFor = (grade) => fees[grades.indexOf(grade)] || 0;

 const openFinanceAction = (action) => {
  setFinanceAction(action);
  setActive('المالية');
 };

 const title = financeAction || active;

 return (
  <div className="app-shell">

   <aside className={`sidebar ${collapsed?'sidebar-collapsed':''}`}>

    <div className="brand">
     <div className="brand-mark"><School size={25}/></div>

     {!collapsed && (
      <div className="brand-copy">
       <strong>مدرسة الريف الجديد</strong>
       <span>للتعليم الخاص</span>
      </div>
     )}

     <button
      className="collapse-btn"
      onClick={() => setCollapsed(!collapsed)}
      aria-label="طي القائمة"
     >
      {collapsed?<PanelRightOpen size={18}/>:<PanelRightClose size={18}/>}
     </button>
    </div>

    <div className="school-chip">
     <span className="live-dot"></span>
     {!collapsed && <>
      <span>العام الدراسي</span>
      <b>2026 – 2027</b>
     </>}
    </div>

    <nav>
     {navGroups.map(group => (
      <div className="nav-group" key={group.title}>
       {!collapsed && <div className="nav-title">{group.title}</div>}

       {group.items.map(item => (
        <button
         key={item.label}
         title={collapsed?item.label:''}
         onClick={() => {
          setActive(item.label);
          setFinanceAction('');
         }}
         className={`nav-item ${active===item.label?'active':''}`}
        >
         <item.icon size={19}/>
         {!collapsed && <span>{item.label}</span>}
         {!collapsed && active===item.label && <i/>}
        </button>
       ))}
      </div>
     ))}
    </nav>

    {!collapsed && (
     <div className="sidebar-bottom">
      <div className="help-icon"><CircleHelp size={18}/></div>
      <div>
       <b>تحتاج إلى مساعدة؟</b>
       <span>مركز المساعدة والدعم</span>
      </div>
     </div>
    )}

    <div className="sidebar-foot">
     {!collapsed && <span>نسخة مراجعة 1.1</span>}
     <span className="secure">
      <ShieldCheck size={14}/>
      {!collapsed && 'بيئة مراجعة'}
     </span>
    </div>

   </aside>

   <main className="main-area">

    <header className="topbar">

     <div className="crumb">
      <span>الرئيسية</span>
      <b>/</b>
      <strong>{title}</strong>
     </div>

     <div className="top-actions">

      <label className="searchbox">
       <Search size={17}/>
       <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="ابحث عن طالب أو رقم..."
       />
      </label>

      <div className="notify-wrap">
       <button
        className="icon-btn notification-btn"
        onClick={() => setShowNotifications(!showNotifications)}
        aria-label="الإشعارات"
       >
        <Bell size={19}/>
        <i/>
       </button>

       {showNotifications && (
        <div className="notification-pop">
         <b>الإشعارات</b>
         <p>هذه نسخة مراجعة ببيانات توضيحية.</p>
         <p>لم يتم ربط Firebase بعد.</p>
        </div>
       )}
      </div>

      <div className="profile">
       <div className="avatar">م</div>
       <div className="profile-text">
        <b>مدير النظام</b>
        <span>المدير العام</span>
       </div>
       <ChevronDown size={15}/>
      </div>

     </div>
    </header>

    <div className="content">

     {active==='لوحة التحكم' && !financeAction && (
      <Dashboard
       students={students}
       filtered={filtered}
       notify={notify}
       setShowAdd={setShowAdd}
       setActive={setActive}
      />
     )}

     {active==='المالية' && (
      <>
       <div className="page-title-row">
        <div>
         <div className="eyebrow">الإدارة المالية الموحدة</div>
         <h1>{financeAction||'المالية'}</h1>
         <p>
          جميع الحسابات والأقساط وسندات القبض في مكان واحد،
          مرتبطة بملف الطالب الموحد.
         </p>
        </div>

        <div className="page-actions">
         <button
          className="outline-action"
          onClick={() => setFinanceAction('')}
         >
          كل أقسام المالية
         </button>
        </div>
       </div>

       {!financeAction ? (
        <>
         <div className="finance-grid">
          {financeGroups.map((group,index) => (
           <div className="finance-card" key={group.title}>
            <div className="stat-icon blue">
             <group.icon size={21}/>
            </div>

            <h3>{index+1}. {group.title}</h3>
            <p>{group.desc}</p>

            <div className="finance-links">
             {group.items.map(item => (
              <button
               key={item}
               onClick={() => openFinanceAction(item)}
              >
               {item}
              </button>
             ))}
            </div>
           </div>
          ))}
         </div>

         <p className="muted-note">
          تنبيه: هذه نسخة مراجعة للواجهات وتدفق العمل.
          لا تُسجل معاملات مالية حقيقية قبل ربط Firebase
          واعتماد صلاحيات المستخدمين.
         </p>
        </>
       ) : (
        <FinanceAction
         action={financeAction}
         students={students}
         feeFor={feeFor}
         form={form}
         setForm={setForm}
         notify={notify}
         onAddStudent={() => setShowAdd(true)}
         onBack={() => setFinanceAction('')}
        />
       )}
      </>
     )}

     {active==='شؤون الطلبة' && !financeAction && (
      <>
       <div className="page-title-row">
        <div>
         <div className="eyebrow">السجل الرئيسي للطلاب</div>
         <h1>شؤون الطلبة</h1>
         <p>
          يعرض الطلاب المسجلين من خلال المالية؛
          لا ننشئ ملفاً ثانياً للطالب.
         </p>
        </div>

        <button
         className="primary-action"
         onClick={() => setShowAdd(true)}
        >
         <Plus size={16}/> تسجيل طالب
        </button>
       </div>

       <StudentTable students={filtered}/>
      </>
     )}

     {active==='الحضور والغياب' && !financeAction && (
      <>
       <div className="page-title-row">
        <div>
         <div className="eyebrow">متابعة الدوام المدرسي</div>
         <h1>الحضور والغياب</h1>
         <p>
          واجهة متابعة الحضور والتأخير والغياب،
          مع مسار مستقل لرمز QR الخاص بالبوابة.
         </p>
        </div>
       </div>

       <div className="finance-grid">
        <div className="finance-card">
         <h3>تسجيل الحضور بواسطة QR</h3>
         <p>
          يُستخدم الرمز الأول لتسجيل حضور الطالب ووقت وصوله،
          ولا يعرض بياناته الخاصة.
         </p>
         <span className="tag-demo">QR البوابة</span>
        </div>

        <div className="finance-card">
         <h3>بوابة ولي الأمر</h3>
         <p>
          رمز QR ثانٍ مستقل يفتح صفحة الطالب المخصصة
          لولي الأمر وفق الصلاحيات المعتمدة.
         </p>
         <span className="tag-demo">QR ولي الأمر</span>
        </div>
       </div>

       <StudentTable students={students}/>
      </>
     )}

     {active==='المواد الدراسية' && !financeAction && (
      <>
       <div className="page-title-row">
        <div>
         <div className="eyebrow">القائمة المعتمدة للمقررات</div>
         <h1>المواد الدراسية</h1>
         <p>
          قائمة المواد التي تُستخدم في شاشات المعلمات ورصد الدرجات.
         </p>
        </div>
       </div>

       <div className="finance-card">
        <div className="finance-links">
         {subjects.map(subject => (
          <button key={subject}>{subject}</button>
         ))}
        </div>
       </div>
      </>
     )}

     {![
      'لوحة التحكم',
      'المالية',
      'شؤون الطلبة',
      'الحضور والغياب',
      'المواد الدراسية'
     ].includes(active) && (
      <div className="section-panel">
       <div className="page-title-row">
        <div>
         <div className="eyebrow">
          مدرسة الريف الجديد للتعليم الخاص
         </div>
         <h1>{active}</h1>
         <p>
          هذه الشاشة ضمن خريطة المشروع، وسيتم استكمال وظائفها
          وربطها بقاعدة البيانات الموحدة.
         </p>
        </div>
       </div>
       <span className="tag-demo">واجهة قيد الاستكمال</span>
      </div>
     )}

     <footer className="rights-footer">
      مدرسة الريف الجديد للتعليم الخاص
      <strong>
       جميع الحقوق محفوظة للكاتبة والمهندسة مها شهوب
      </strong>
      <span>© 2026 · نسخة مراجعة للتصميم</span>
     </footer>

    </div>
   </main>

   {showAdd && (
    <div
     className="modal-backdrop"
     onMouseDown={e => {
      if(e.target===e.currentTarget) setShowAdd(false);
     }}
    >
     <form className="modal" onSubmit={addStudent}>

      <div className="modal-head">
       <div>
        <h2>تسجيل طالب جديد</h2>
        <p>نموذج مراجعة — لا يحفظ في Firebase بعد</p>
       </div>

       <button
        type="button"
        className="icon-btn"
        onClick={() => setShowAdd(false)}
       >
        <X size={19}/>
       </button>
      </div>

      <label>
       اسم الطالب
       <input
        value={studentName}
        onChange={e => setStudentName(e.target.value)}
        placeholder="اكتب اسم الطالب كاملاً"
        required
       />
      </label>

      <label>
       الصف الدراسي
       <select
        value={studentGrade}
        onChange={e => setStudentGrade(e.target.value)}
       >
        {grades.map(grade => (
         <option key={grade}>{grade}</option>
        ))}
       </select>
      </label>

      <label>
       رسوم الاشتراك السنوية
       <input
        value={`${feeFor(studentGrade)} دينار ليبي`}
        readOnly
       />
      </label>

      <div className="modal-actions">
       <button
        type="button"
        className="cancel-btn"
        onClick={() => setShowAdd(false)}
       >
        إلغاء
       </button>

       <button className="primary-btn" type="submit">
        إضافة للمعاينة
       </button>
      </div>

     </form>
    </div>
   )}

   {toast && (
    <div className="toast">
     <CheckCircle2 size={18}/>
     {toast}
    </div>
   )}

  </div>
 );
}

function Dashboard({
 students,filtered,notify,setShowAdd,setActive
}) {
 return (
  <>
   <section className="welcome-row">
    <div>
     <div className="eyebrow">
      <span className="eyebrow-line"/>
      نظام الإدارة المدرسية المتكامل
     </div>
     <h1>
      مرحباً بك في <em>مدرسة الريف الجديد</em>
     </h1>
     <p>نظرة شاملة على أداء المدرسة وعملياتها اليومية.</p>
    </div>

    <div className="date-card">
     <CalendarDays size={18}/>
     <div>
      <span>العام الدراسي</span>
      <b>2026 – 2027</b>
     </div>
    </div>
   </section>

   <section className="stat-grid">
    <Stat icon={Users} label="إجمالي الطلاب"
     value={String(students.length)}
     note="سجلات في نسخة المعاينة"
     tone="blue" trend="طلاب"/>

    <Stat icon={GraduationCap} label="المعلمون"
     value="24" note="بيانات توضيحية"
     tone="violet" trend="—"/>

    <Stat icon={School} label="الفصول والشعب"
     value="18" note="بيانات توضيحية"
     tone="teal" trend="—"/>

    <Stat icon={Wallet} label="الرسوم"
     value="حسب الصف"
     note="جدول الاشتراكات المعتمد"
     tone="gold" trend="مالية"/>
   </section>

   <section className="dashboard-grid">

    <div className="panel attendance-panel">
     <div className="panel-head">
      <div>
       <h2>ملخص الحضور اليومي</h2>
       <p>مؤشرات الحضور والغياب والتأخير</p>
      </div>

      <button
       className="subtle-btn"
       onClick={() => setActive('الحضور والغياب')}
      >
       فتح القسم <ArrowUpLeft size={15}/>
      </button>
     </div>

     <div className="attendance-summary">
      <div className="attendance-main">
       <div className="ring">
        <div>
         <b>92%</b>
         <span>نسبة الحضور</span>
        </div>
       </div>

       <div className="attendance-legend">
        <Legend color="green" label="مبكرون" value="266"/>
        <Legend color="red" label="غائبون" value="15"/>
        <Legend color="amber" label="متأخرون" value="8"/>
       </div>
      </div>

      <div className="attendance-foot">
       <span>
        <TrendingUp size={15}/>
        مؤشرات توضيحية للمراجعة
       </span>
       <b className="positive">—</b>
      </div>
     </div>
    </div>

    <div className="panel quick-panel">
     <div className="panel-head">
      <div>
       <h2>الوصول السريع</h2>
       <p>اختصارات المهام اليومية</p>
      </div>
     </div>

     <div className="quick-grid">
      <Quick icon={Plus} label="إضافة طالب"
       onClick={() => setShowAdd(true)}/>

      <Quick icon={UserRoundCheck} label="الحضور والغياب"
       onClick={() => setActive('الحضور والغياب')}/>

      <Quick icon={ClipboardList} label="رصد الدرجات"
       onClick={() => setActive('الدرجات والنتائج')}/>

      <Quick icon={Receipt} label="المالية"
       onClick={() => setActive('المالية')}/>
     </div>
    </div>

   </section>

   <section className="lower-grid">

    <div className="panel students-panel">
     <div className="panel-head">
      <div>
       <h2>الطلاب</h2>
       <p>قائمة مختصرة من السجل الموحد</p>
      </div>

      <button
       className="subtle-btn"
       onClick={() => setActive('شؤون الطلبة')}
      >
       عرض الكل <ArrowUpLeft size={15}/>
      </button>
     </div>

     <StudentTable students={filtered}/>
    </div>

    <div className="panel activity-panel">
     <div className="panel-head">
      <div>
       <h2>آخر العمليات</h2>
       <p>سجل توضيحي لحين تفعيل سجل التدقيق</p>
      </div>
      <MoreHorizontal size={18}/>
     </div>

     <div className="activity-list">

      <ActivityCard
       icon={UserRoundCheck}
       tone="green"
       title="تسجيل حضور"
       desc="مثال توضيحي لعملية حضور"
       time="08:05 صباحاً"
      />

      <ActivityCard
       icon={Users}
       tone="blue"
       title="تحديث بيانات طالب"
       desc="مثال توضيحي لتحديث سجل"
       time="08:32 صباحاً"
      />

      <ActivityCard
       icon={Wallet}
       tone="gold"
       title="عملية مالية"
       desc="بانتظار ربط Firebase"
       time="09:10 صباحاً"
      />

     </div>
    </div>

   </section>
  </>
 );
}

function FinanceAction({
 action,students,feeFor,form,setForm,
 notify,onAddStudent,onBack
}) {
 return (
  <>
   <div className="section-panel">

    <div className="page-title-row">
     <div>
      <h2>{action}</h2>
      <p>
       نموذج واجهة للمراجعة قبل ربط قاعدة البيانات.
       لن يتم تسجيل أموال حقيقية في هذه النسخة.
      </p>
     </div>

     <button className="outline-action" onClick={onBack}>
      العودة إلى أقسام المالية
     </button>
    </div>

    {action.includes('تسديد') ? (
     <>
      <div className="form-grid">

       <label>
        اسم الطالب
        <select required defaultValue="">
         <option value="">اختر الطالب</option>
         {students.map(student => (
          <option key={student.id} value={student.id}>
           {student.name} — {student.id}
          </option>
         ))}
        </select>
       </label>

       <label>
        اسم الدافع
        <input
         value={form.payer}
         onChange={e => setForm({...form,payer:e.target.value})}
         placeholder="اسم الشخص الذي دفع"
        />
       </label>

       <label>
        اسم المستلم
        <input
         value={form.receiver}
         onChange={e => setForm({...form,receiver:e.target.value})}
        />
       </label>

       <label>
        المبلغ بالدينار الليبي
        <input
         type="number"
         min="0"
         value={form.amount}
         onChange={e => setForm({...form,amount:e.target.value})}
         placeholder="0.00"
        />
       </label>

       <label>
        السنة الدراسية
        <select
         value={form.year}
         onChange={e => setForm({...form,year:e.target.value})}
        >
         <option>2026-2027</option>
         <option>2025-2026</option>
        </select>
       </label>

       <label>
        نوع الدفعة
        <select
         value={form.kind}
         onChange={e => setForm({...form,kind:e.target.value})}
        >
         <option>رسوم السنة الحالية</option>
         <option>دين سابق</option>
        </select>
       </label>

      </div>

      <p className="muted-note">
       عند التشغيل الفعلي يُسجل اليوم والتاريخ والوقت بتوقيت ليبيا
       تلقائياً، مع رقم سند قبض غير مكرر واسم المستخدم المستلم.
      </p>

      <button
       className="primary-action"
       onClick={() => notify('هذه معاينة فقط؛ لن تُسجل دفعة قبل ربط قاعدة البيانات.')}
      >
       معاينة سند القبض
      </button>
     </>
    ) : action.includes('الفصول بالأقساط') ? (
     <>
      <table className="fee-table">
       <thead>
        <tr>
         <th>الصف الدراسي</th>
         <th>رسوم الاشتراك (د.ل)</th>
        </tr>
       </thead>

       <tbody>
        {grades.map((grade,index) => (
         <tr key={grade}>
          <td>{grade}</td>
          <td>{fees[index].toLocaleString('en-US')}</td>
         </tr>
        ))}
       </tbody>
      </table>

      <p className="muted-note">
       الرسوم الجديدة ترتبط بالصف في السنة الجديدة،
       بينما تبقى رسوم وديون السنوات السابقة ثابتة في أرشيف كل سنة.
      </p>
     </>
    ) : action.includes('تسجيل طالب') ? (
     <>
      <div className="muted-note">
       تسجيل الطالب من المالية ينشئ ملفاً واحداً في سجل الطلاب الموحد،
       ويظهر في شؤون الطلبة دون إعادة إدخال.
      </div>

      <button className="primary-action" onClick={onAddStudent}>
       <Plus size={16}/> فتح نموذج تسجيل الطالب
      </button>
     </>
    ) : action.includes('ترحيل') || action.includes('راسب') ? (
     <>
      <p>
       تُجهز شاشة الترحيل بقائمة الطلاب مع تحديد افتراضي للترقية،
       وإمكانية استثناء الراسبين أو إرجاع طالب بعد الترحيل.
       لا تنفذ هذه النسخة ترحيلاً فعلياً.
      </p>

      <span className="tag-demo">
       يتطلب اعتماد السنة الدراسية قبل التنفيذ
      </span>
     </>
    ) : (
     <>
      <p>
       سيتم تصميم النموذج التفصيلي لهذا الإجراء
       ضمن مرحلة استكمال العمليات وربط Firebase.
      </p>

      <div className="finance-links">
       {['الاسم','التاريخ','اليوم','الوقت','المبلغ','اسم المسؤول'].map(item => (
        <button key={item}>{item}</button>
       ))}
      </div>
     </>
    )}

   </div>
  </>
 );
}

function StudentTable({students}) {
 return (
  <div className="section-panel">
   <table className="data-table">
    <thead>
     <tr>
      <th>اسم الطالب</th>
      <th>الرقم التعريفي</th>
      <th>الصف</th>
      <th>الشعبة</th>
      <th>الحالة</th>
     </tr>
    </thead>

    <tbody>
     {students.map(student => (
      <tr key={student.id}>
       <td><b>{student.name}</b></td>
       <td>{student.id}</td>
       <td>{student.grade}</td>
       <td>{student.section}</td>
       <td>
        <span className={`status ${
         student.status==='غائب'?'absent':
         student.status==='متأخر'?'late':'regular'
        }`}>
         {student.status}
        </span>
       </td>
      </tr>
     ))}
    </tbody>
   </table>

   {!students.length && (
    <p className="muted-note">لا توجد نتائج مطابقة للبحث.</p>
   )}
  </div>
 );
}

function Stat({icon:Icon,label,value,note,tone,trend}) {
 return (
  <div className="stat-card">
   <div className={`stat-icon ${tone}`}>
    <Icon size={21}/>
   </div>

   <div className="stat-info">
    <span>{label}</span>
    <strong>{value}</strong>
    <small>{note}</small>
   </div>

   <div className={`stat-trend ${tone}`}>
    {trend}
   </div>
  </div>
 );
}

function Legend({color,label,value}) {
 return (
  <div className="legend-row">
   <span className={`legend-dot ${color}`}/>
   <span>{label}</span>
   <b>{value}</b>
  </div>
 );
}

function Quick({icon:Icon,label,onClick}) {
 return (
  <button className="quick-action" onClick={onClick}>
   <span><Icon size={19}/></span>
   <b>{label}</b>
   <ArrowUpLeft size={14}/>
  </button>
 );
}

function ActivityCard({icon:Icon,tone,title,desc,time}) {
 return (
  <div className="activity-item">
   <div className={`activity-icon ${tone}`}>
    <Icon size={17}/>
   </div>

   <div className="activity-copy">
    <b>{title}</b>
    <span>{desc}</span>
    <small>
     <Clock3 size={12}/>
     {time}
    </small>
   </div>
  </div>
 );
}

createRoot(document.getElementById('root')).render(<App/>);
