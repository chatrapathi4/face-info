import WebcamCapture from './WebcamCapture';
import ImageUpload from './ImageUpload';
import Navbar from './components/Navbar';
import Home from './components/Home';
function App() {
  return (
    <div>
      <h1>Face Recognition App</h1>
      <Navbar />
      <Home/>
      <WebcamCapture />
      <ImageUpload />
    </div>
  );
}

export default App;
