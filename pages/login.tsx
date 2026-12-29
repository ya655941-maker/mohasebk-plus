import React from 'react';
import { Navigate } from 'react-router';
import { ShieldCheck, ChartNoAxesCombined, Sparkles } from 'lucide-react';
import { FlootLoginButton } from '../components/FlootLoginButton';
import { useAuth } from '../helpers/useAuth';
import styles from './login.module.css';

export default function LoginPage() {
  const { authState } = useAuth();
  if (authState.type === 'authenticated') return <Navigate to="/" replace />;
  return <main className={styles.page} dir="rtl">
    <section className={styles.visual}>
      <div className={styles.logo}><span><ChartNoAxesCombined size={25}/></span><b>محاسبك <i>بلس</i></b></div>
      <div className={styles.visualCopy}><span className={styles.eyebrow}><Sparkles size={15}/> إدارة مالية أذكى</span><h1>تجارتك تستحق<br/><em>حسابات واضحة.</em></h1><p>تابع المبيعات والمشتريات والمخزون والديون من لوحة واحدة، أينما كنت.</p></div>
      <div className={styles.visualFoot}><ShieldCheck size={17}/> خصوصية بيانات كل تاجر محفوظة</div>
      <div className={styles.ring}/><div className={styles.ringTwo}/>
    </section>
    <section className={styles.formSide}><div className={styles.formCard}><div className={styles.mobileLogo}><span><ChartNoAxesCombined size={22}/></span><b>محاسبك <i>بلس</i></b></div><div className={styles.formIcon}><ShieldCheck size={25}/></div><span className={styles.welcome}>مرحباً بعودتك</span><h2>سجّل دخولك إلى حسابك</h2><p>استخدم حساب Google للوصول الآمن إلى بيانات تجارتك.</p><FlootLoginButton className={styles.googleButton}/><div className={styles.secure}><ShieldCheck size={15}/> تسجيل دخول آمن عبر Google</div><small className={styles.note}>بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية.</small></div><footer>© 2026 محاسبك بلس · جميع الحقوق محفوظة</footer></section>
  </main>;
}
