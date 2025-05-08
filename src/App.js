import './App.css';
import { Navigate, redirect, Route, Routes, useNavigate } from "react-router-dom";
import SuspenseWrapper from "./components/SuspenseWrapper/SuspenseWrapper";
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import Header from './components/Header/components/Header';
import Footer from './components/Footer';
import cc from 'classcat';
import ProfilePage from './pages/ProfilePage';
import { ProtectedRoute } from './pages/ProtectedRoute';

function App() {


  const defaulStyles = "m-0 xl:mx-5"


  return (
    <>
      <SuspenseWrapper>
        <div className='min-h-dvh flex flex-col'>
          <Header styles={defaulStyles} />
          <div className={cc('flex-1 py-5 px-10')}>
            <Routes>
              <Route path={"/"} element={<HomePage />} />

              <Route path={"/news"}>
                <Route path={":newsCode"} element={<NewsPage />} />
              </Route>

              {/* 
              TODO:
              Убрать id из URL запроса
               */}
              <Route path={"/profile"}>
                <Route path={":userId"} element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } />
              </Route>
            </Routes>

          </div>
          <Footer styles={defaulStyles} />
        </div>
      </SuspenseWrapper>
    </>
  );
}

export default App;
