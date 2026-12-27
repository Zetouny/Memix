import PropTypes from "prop-types";
import { useNavigate, useLocation } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import { ToastProvider } from "@heroui/toast";
import UserProvider from "@/provider/UserProvider";
import Navigator from "@/components/Navigator";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const AppWrapper = ({ children }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <HeroUIProvider navigate={navigate}>
      <ToastProvider placement="top-center" toastOffset={25} />
      <UserProvider>
        <main className="flex min-h-screen flex-col items-center px-4 xl:px-0">
          <Navigator />
          <div className="container flex-1">{children}</div>
          <Footer />
        </main>
      </UserProvider>
    </HeroUIProvider>
  );
};

AppWrapper.propTypes = {
  children: PropTypes.element.isRequired,
};

export default AppWrapper;
