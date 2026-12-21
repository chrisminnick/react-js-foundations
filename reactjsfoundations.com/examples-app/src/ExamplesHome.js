import Helmet from 'react-helmet';

function ExamplesHome() {
  return (
    <>
      <Helmet>
        <title>ReactJS Foundations: Code Examples</title>
        <meta
          name="description"
          content="Live, runnable versions of the code listings from ReactJS Foundations by Chris Minnick."
        />
      </Helmet>
      <h1>ReactJS Foundations: Code Examples</h1>
      <p>
        These are live, runnable versions of the code listings from{' '}
        <a href="/book/">ReactJS Foundations</a>. Pick a chapter from the menu
        to see each listing in action.
      </p>
      <p>
        The examples were written for the React version covered in the book.
        To see what has changed in React since then, read{' '}
        <a href="/whats-new/">What's New in React</a>.
      </p>
    </>
  );
}

export default ExamplesHome;
