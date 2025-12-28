import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

function App() {
  const Home = lazy(() => import('./components/Home'));
  const StoryPage = lazy(() => import('./components/StoryPage'));
  return (
    <>
      {/* appLayout
-Home
--header
--feed
---stories(data = useFetch)
----story{data} onClick=link to=/searchPage
---body(useFetch)
--footer
-searchPage
*/}

      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<h1>Loading....</h1>}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/storyPage/:id"
          element={
            <Suspense fallback={<h1>Loading....</h1>}>
              <StoryPage />
            </Suspense>
          }
        />
      </Routes>
    </>
  );
}

export default App;
