import LoginImage from "@/components/svg/undraw_login_re_4vu2.svg";
import textStyle from "@/lib/styles";

const AuthShell = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <main className="container my-12 flex items-start justify-center gap-8 md:my-20">
    <div className="hidden w-7/12 sm:block">
      <img src={LoginImage.src} alt="" />
    </div>
    <div className="w-full sm:w-5/12">
      <div className="mb-12">
        <h1 className={textStyle.h2}>{title}</h1>
        <p className={`${textStyle.subTitle} mt-6`}>Nhập thông tin của bạn bên dưới</p>
      </div>
      <div className="max-w-[500px]">{children}</div>
    </div>
  </main>
);

export default AuthShell;
