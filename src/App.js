import './App.css';
import { Navigate, redirect, Route, Routes, useNavigate } from "react-router-dom";
import SuspenseWrapper from "./components/SuspenseWrapper/SuspenseWrapper";
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  const defaulStyles = "px-8"


  return (
    <>
      <SuspenseWrapper>
        <div className='min-h-dvh flex flex-col'>
          <Header styles={defaulStyles} />
          <div className='flex-1'>
            <Routes>
              <Route path={"/"} element={<HomePage />} />

              <Route path={"/news"}>
                <Route path={":newsCode"} element={<NewsPage />} />
              </Route>
              {/* <Route path={"/object"}>
                    <Route path={":objectType/:objectId"} element={
                        <ProtectedRoute>
                            <RealObjectPage/>
                        </ProtectedRoute>
                    }/>
                </Route> */}
            </Routes>

          </div>
          <Footer styles={defaulStyles} />
        </div>
      </SuspenseWrapper>
    </>
  );
}

export default App;
