import ThemeToggle from "@/components/ui/ezryuicomponents/ThemeToggle";
import LanguagePicker from "@/components/ui/ezryuicomponents/LanguagePicker";
import AccountManagement from "@/components/layout/AccountManagement";

export default function Header(){
    return (
        <header className="flex justify-end items-center gap-3 px-6 py-4">
          <ThemeToggle/>

          <LanguagePicker/>

          <AccountManagement/>
        </header>
    );
}