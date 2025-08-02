import Spline from '@splinetool/react-spline/next';

export default function Home() {
  return (
    <main style={{ display: 'flex', alignItems: 'center', minHeight: '100vh', paddingLeft: 32 }}>
      <div className="wellcome" style={{ flex: 1 }}>
        Wellcome
      </div>
      <div style={{ width: 500, maxWidth: '50vw', minWidth: 300 }}>
        <Spline scene="https://prod.spline.design/wPqq6Sg0U8bMmgmo/scene.splinecode" />
      </div>
    </main>
  );
}