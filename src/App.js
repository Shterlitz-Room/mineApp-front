import './App.css';
import { Navigate, redirect, Route, Routes, useNavigate } from "react-router-dom";
import SuspenseWrapper from "./components/SuspenseWrapper/SuspenseWrapper";
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import Header from './components/Header/components/Header';
import Footer from './components/Footer';
import cc from 'classcat';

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
