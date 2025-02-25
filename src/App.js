import './App.css';
import Header from './components/Header/components/Header';
import {Navigate, redirect, Route, Routes, useNavigate} from "react-router-dom";
import SuspenseWrapper from "./components/SuspenseWrapper/SuspenseWrapper";
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import Footer from './components/Header/components/Footer';

function App() {

  const defaulStyles = "px-8"
  
  
  return (
    <>
      <SuspenseWrapper>
          <Header styles={defaulStyles}/>
          <Routes>
              <Route path={"/"} element={<HomePage/>}>
                  <Route path={"object"} element={null}/>
              </Route>
              <Route path={"/news"}>
                  <Route path={":newsCode"} element={<NewsPage/>}/>
              </Route>
              {/* <Route path={"/object"}>
                  <Route path={":objectType/:objectId"} element={
                      <ProtectedRoute>
                          <RealObjectPage/>
                      </ProtectedRoute>
                  }/>
              </Route> */}
          </Routes>
          <Footer styles={defaulStyles}/>
      </SuspenseWrapper>
    </>
  );
}

export default App;
