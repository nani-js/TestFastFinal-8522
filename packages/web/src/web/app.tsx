import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { ProtectedRoute } from "./components/protected-route";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

// Public pages
import Index from "./pages/index";
import Login from "./pages/login";
import Signup from "./pages/signup";

// Developer pages
import DeveloperDashboard from "./pages/developer/index";
import DeveloperApps from "./pages/developer/apps";
import DeveloperTesters from "./pages/developer/testers";
import DeveloperMessages from "./pages/developer/messages";
import DeveloperSettings from "./pages/developer/settings";
import DeveloperAnalytics from "./pages/developer/analytics";

// Tester pages
import TesterDashboard from "./pages/tester/index";
import TesterExplore from "./pages/tester/explore";
import TesterApplications from "./pages/tester/applications";
import TesterMessages from "./pages/tester/messages";
import TesterSettings from "./pages/tester/settings";

function App() {
  return (
    <Provider>
      <Switch>
        {/* Public */}
        <Route path="/" component={Index} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />

        {/* Developer routes */}
        <Route path="/developer">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperDashboard />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/developer/apps">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperApps />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/developer/apps/:id/analytics">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperAnalytics />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/developer/testers">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperTesters />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/developer/messages">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperMessages />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/developer/settings">
          {() => (
            <ProtectedRoute requiredRole="developer">
              <DeveloperSettings />
            </ProtectedRoute>
          )}
        </Route>

        {/* Tester routes */}
        <Route path="/tester">
          {() => (
            <ProtectedRoute requiredRole="tester">
              <TesterDashboard />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/tester/explore">
          {() => (
            <ProtectedRoute requiredRole="tester">
              <TesterExplore />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/tester/applications">
          {() => (
            <ProtectedRoute requiredRole="tester">
              <TesterApplications />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/tester/messages">
          {() => (
            <ProtectedRoute requiredRole="tester">
              <TesterMessages />
            </ProtectedRoute>
          )}
        </Route>
        <Route path="/tester/settings">
          {() => (
            <ProtectedRoute requiredRole="tester">
              <TesterSettings />
            </ProtectedRoute>
          )}
        </Route>
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
