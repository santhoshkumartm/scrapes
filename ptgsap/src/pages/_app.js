import "@/styles/globals.css";
import Header from "@/components/header/index";
import Transition from "@/components/transition/index";
import { TransitionContextProvider } from "@/components/TransitionContext/TransitionContext";

export default function App({ Component, pageProps, router }) {
  return(
    <TransitionContextProvider>
      <Header />
      <Transition>
        <Component {...pageProps} key={router.route}/>
      </Transition>
    </TransitionContextProvider>
  );
}
