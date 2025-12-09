import React, { useState } from 'react';
import { Clipboard, Check, ExternalLink, Database, Key, Shield, AlertTriangle } from 'lucide-react';

const FirebaseSetupGuide: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const steps = [
    {
      title: "1. إنشاء مشروع جديد",
      icon: <ExternalLink className="w-6 h-6" />,
      content: (
        <div className="space-y-2 text-right">
          <p>ادخل على <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold underline">Firebase Console</a>.</p>
          <p>اضغط على <strong>Create a project</strong>.</p>
          <p>اكتب اسم المشروع (مثلاً: <code>Esteem Media</code>) واضغط Continue.</p>
          <p>عطل خيار Google Analytics (عشان ننجز بسرعة) واضغط <strong>Create project</strong>.</p>
        </div>
      )
    },
    {
      title: "2. تفعيل الويب (Web App)",
      icon: <Key className="w-6 h-6" />,
      content: (
        <div className="space-y-2 text-right">
          <p>بعد ما المشروع يفتح، في الصفحة الرئيسية اضغط على أيقونة الويب <strong>(علامة &lt;/&gt;)</strong>.</p>
          <p>اكتب اسم للتطبيق (مثلاً <code>Website</code>) واضغط <strong>Register app</strong>.</p>
          <p>هيظهرلك كود فيه <code>const firebaseConfig = ...</code>.</p>
          <p className="bg-yellow-50 p-2 border border-yellow-200 rounded text-sm text-yellow-800">
            ⚠ متقفلش الصفحة دي! خد البيانات اللي جوه <code>firebaseConfig</code> وروح حطها في ملف <code>src/firebase.ts</code> بدلاً من البيانات الوهمية.
          </p>
        </div>
      )
    },
    {
      title: "3. إعداد قاعدة البيانات (Firestore)",
      icon: <Database className="w-6 h-6" />,
      content: (
        <div className="space-y-2 text-right">
          <p>من القائمة الجانبية اختار <strong>Build</strong> ثم <strong>Firestore Database</strong>.</p>
          <p>اضغط <strong>Create Database</strong>.</p>
          <p>اختار الموقع (الخادم) القريب منك (أوروبا أو أمريكا مش هتفرق دلوقتي).</p>
          <p>في خطوة قواعد الأمان (Security Rules)، اختار <strong>Start in test mode</strong>.</p>
          <p className="text-xs text-gray-500">ده هيسمح بالكتابة في القاعدة لمدة 30 يوم لحد ما نأمنها بعدين.</p>
        </div>
      )
    },
    {
      title: "4. إعداد الدخول (Authentication)",
      icon: <Shield className="w-6 h-6" />,
      content: (
        <div className="space-y-2 text-right">
          <p>من القائمة الجانبية اختار <strong>Build</strong> ثم <strong>Authentication</strong>.</p>
          <p>اضغط <strong>Get started</strong>.</p>
          <p>في تبويب <strong>Sign-in method</strong>، اختار <strong>Email/Password</strong>.</p>
          <p>فعل أول خيار (Enable) واضغط <strong>Save</strong>.</p>
          <p>بعدين روح لتبويب <strong>Users</strong> واضغط <strong>Add user</strong> واعمل حساب ليك (إيميل وباسورد) عشان ده اللي هتدخل بيه لوحة التحكم.</p>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 bg-gray-100 z-[100] overflow-y-auto font-arabic" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          
          {/* Header */}
          <div className="bg-primary p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">مطلوب إعداد Firebase</h1>
            <p className="text-white/90 text-lg">
              الموقع جاهز، بس ناقص "الموتور" اللي هيشغله.
              امشي ورا الخطوات دي عشان نربط الموقع بقاعدة البيانات.
            </p>
          </div>

          {/* Steps */}
          <div className="p-8 space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-100 text-primary rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                  <div className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                    {step.content}
                  </div>
                </div>
              </div>
            ))}

            {/* Config File Example */}
            <div className="mt-8 pt-8 border-t border-gray-100">
              <h3 className="text-xl font-bold text-dark mb-4">شكل الملف النهائي (firebase.ts)</h3>
              <div className="bg-[#1e1e1e] text-gray-300 p-4 rounded-lg font-mono text-sm text-left dir-ltr relative overflow-hidden group">
                <pre>{`const firebaseConfig = {
  apiKey: "AIzaSyD-xYz...", // 👈 ده اللي هتغيره
  authDomain: "project-id.firebaseapp.com",
  projectId: "project-id",
  storageBucket: "project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123..."
};`}</pre>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-white/10 px-2 py-1 rounded text-xs text-white">مثال فقط</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
              <p className="text-blue-800 font-bold">
                بعد ما تخلص الخطوات دي وتعدل ملف <code>firebase.ts</code>، اعمل Refresh للصفحة دي وهتلاقي الموقع اشتغل فوراً.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirebaseSetupGuide;