import { GitHubBanner, Refine, WelcomePage } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import {BrowserRouter, Outlet, Route, Routes} from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import Dashboard from "@/pages/dashboard.tsx";
import {BookOpen, GraduationCap, Home} from "lucide-react";
import {Layout} from "@/components/refine-ui/layout/layout.tsx";
import SubjectsList from "@/pages/subjects/List.tsx";
import SubjectCreat from "@/pages/subjects/Create.tsx";
import ClassesList from "@/pages/classes/List.tsx";
import ClassesCreat from "@/pages/classes/Create.tsx";
import.meta.env.VITE_BACKEND_BASAE_URL

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "jAwJox-UyUZq7-k8Ug2V",
              }}
              resources={[
                  {
                      name:'dashboard',
                      list:'/',meta :{label:'Home',icon:<Home/>},
                  },
                  {
                      name:'subjects',
                      list:'/subjects',
                      create: "/subjects/create",
                     meta :{label:"subjects",icon:<BookOpen/>},
                  },

                  {
                      name:'Classes',
                      list:'/classes',
                      create: "/classes/create",
                      meta :{label:"Classes",icon:<GraduationCap/>},
                  }
              ]}
            >

                <Routes>
                    <Route
                        element={
                            <Layout>
                                <Outlet/>
                            </Layout>
                        }
                    >
                        <Route path='/' element={<Dashboard/>}  />

                        <Route path='/subjects'>
                            <Route index element={<SubjectsList/>}/>
                            <Route path='create' element={<SubjectCreat/>}/>
                        </Route>
                        <Route path='/classes'>
                            <Route index element={<ClassesList/>}/>
                            <Route path='create' element={<ClassesCreat/>}/>
                        </Route>
                    </Route>
                </Routes>
              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
