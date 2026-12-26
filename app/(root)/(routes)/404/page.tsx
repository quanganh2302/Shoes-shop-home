import { cn } from "@/lib/utils";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import TitleSection from "@/components/blocks/title-section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Page404 = () => {
  return (
    <div
      className={cn(
        "container flex flex-col items-center justify-center h-[400px]",
        styles.layoutMargin
      )}
    >
      <TitleSection
        className={cn(
          " bg-clip-text text-transparent inline-block pb-4 md:text-[100px] text-[80px]",
          styles.gradient1
        )}
        title="404 Not Found"
      />
      <p className={cn(textStyle.subTitle, "text-center")}>
        Your visited page not found. You may go home page.
      </p>
      <div className={cn(styles.hoverBtn1, "mt-16")}>
        <Button
          asChild
          className=" bg-transparent hover:bg-transparent uppercase"
          size={"lg"}
        >
          <Link href="/">Back To Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default Page404;
