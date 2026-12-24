import { lazy } from 'react';
import { routes } from './routes';
import Helmet from 'react-helmet';
import CodeLinks from './CodeLinks';
import { Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { SocialIcon } from 'react-social-icons';

const MainNav = lazy(() => import('./MainNav'));

function App(props) {
  const location = useLocation();
  // One address per example, without query strings or a trailing slash. The
  // examples home page keeps its slash, to match sitemap.xml.
  const canonical = `https://www.reactjsfoundations.com/examples${
    location.pathname.replace(/\/+$/, '') || '/'
  }`;
  return (
    <>
      <Helmet>
        <title>ReactJS Foundations Code Examples</title>
        <meta
          name="description"
          content="Code examples, tutorials, updates, downloads, and blog for ReactJS Foundations by Chris Minnick. Get up to speed on building applications with ReactJS."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
        <meta
          property="og:image"
          content="https://www.reactjsfoundations.com/images/cover.jpg"
        />
        <meta
          property="og:description"
          content="Code examples, tutorials, updates, downloads, and blog for ReactJS Foundations by Chris Minnick. Get up to speed on building applications with ReactJS."
        />
        <link rel="preload" as="image" href="/images/cover.webp" />
      </Helmet>
      <div className="container">
        <Suspense fallback={<div>loading...</div>}>
          <div id="column2">
            <main>
              {routes}
              <CodeLinks />
            </main>
          </div>
          <Suspense fallback={<div>Loading...</div>}>
            <MainNav />
          </Suspense>
          <div id="column3">
            <div className="social_icons">
              <SocialIcon
                url="https://twitter.com/chrisminnick"
                style={{ height: 40, width: 40, margin: '8px' }}
              />
              <SocialIcon
                url="https://www.linkedin.com/in/chrisminnick/"
                style={{ height: 40, width: 40, margin: '8px' }}
              />
            </div>
            <a href="/book/">
              <picture style={{ maxWidth: '100%', height: 'auto' }}>
                <source srcSet="/images/cover.webp" type="image/webp" />
                <source srcSet="/images/cover.jpg" type="image/jpeg" />
                <img
                  src="/images/cover.jpg"
                  width="200"
                  height="250"
                  style={{ maxWidth: '100%', height: 'auto' }}
                  alt="React JS Foundations"
                />
              </picture>
            </a>

            <br />
            <br />
                      </div>
        </Suspense>
      </div>
    </>
  );
}

export default App;
