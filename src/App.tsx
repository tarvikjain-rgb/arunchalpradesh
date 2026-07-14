import { Route, Switch, Router as WouterRouter } from 'wouter';
import { AnimatePresence } from 'framer-motion';

import Splash from "./pages/splash";
import Home from "./pages/home";
import Places from "./pages/places";
import Culture from "./pages/culture";
import Festivals from "./pages/festivals";
import Cuisine from "./pages/cuisine";
import Wildlife from "./pages/wildlife";
import Handicrafts from "./pages/handicrafts";
import EcoTourism from "./pages/ecotourism";
import AIAssistant from "./pages/ai-assistant";
import Quiz from "./pages/quiz";
import SearchScreen from "./pages/search";
import Favorites from "./pages/favorites";
import Recommend from "./pages/recommend";
import Translator from "./pages/translate";
import VoiceAssistant from "./pages/voice";
import Profile from "./pages/profile";
import Docs from "./pages/docs";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p>Page not found</p>
    </div>
  );
}

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Splash} />
        <Route path="/home" component={Home} />
        <Route path="/places" component={Places} />
        <Route path="/culture" component={Culture} />
        <Route path="/festivals" component={Festivals} />
        <Route path="/cuisine" component={Cuisine} />
        <Route path="/wildlife" component={Wildlife} />
        <Route path="/handicrafts" component={Handicrafts} />
        <Route path="/ecotourism" component={EcoTourism} />
        <Route path="/ai" component={AIAssistant} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/search" component={SearchScreen} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/recommend" component={Recommend} />
        <Route path="/translate" component={Translator} />
        <Route path="/voice" component={VoiceAssistant} />
        <Route path="/profile" component={Profile} />
        <Route path="/docs" component={Docs} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <WouterRouter>
      <Router />
    </WouterRouter>
  );
}
