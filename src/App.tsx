import { Refine ,Authenticated } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
    DocumentTitleHandler, NavigateToResource,
    UnsavedChangesNotifier,
} from "@refinedev/react-router";
import {BrowserRouter, Outlet, Route, Routes} from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import { authProvider } from "./providers/auth.ts";

import {BookOpen, GraduationCap, Home} from "lucide-react";
import {Layout} from "@/components/refine-ui/layout/layout.tsx";
///
import SubjectsList from "@/pages/subjects/List.tsx";
import SubjectCreat from "@/pages/subjects/Create.tsx";
import ClassesList from "@/pages/classes/List.tsx";
import ClassesCreat from "@/pages/classes/Create.tsx";
import ClassesShow from "@/pages/classes/show.tsx";
import Dashboard from "@/pages/dashboard.tsx";
import { Login } from "./pages/login";
import { Register } from "./pages/register";


import.meta.env.VITE_BACKEND_BASAE_URL

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              authProvider={authProvider}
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
                      name:'classes',
                      list:'/classes',
                      create: "/classes/create",
                      show: "/classes/show/:id",
                      meta :{label:"Classes",icon:<GraduationCap/>},
                  }
              ]}
            >

                <Routes>

                    <Route
                        element={
                            <Authenticated key="public-routes" fallback={<Outlet />}>
                                <NavigateToResource fallbackTo="/" />
                            </Authenticated>
                        }
                    >
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>

                    <Route
                        element={
                            <Authenticated key="private-routes" fallback={<Login />}>

                            <Layout>
                                <Outlet/>
                            </Layout>
                            </Authenticated>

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
                            <Route path='show/:id' element={<ClassesShow/>}/>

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
