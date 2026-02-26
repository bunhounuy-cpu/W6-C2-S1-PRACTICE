import pnLogo from "./assets/pn-logo.png";
import Header from './components/Header'
import TableScore from './components/Score'
import {JAVA_RESULTS, PYTHON_RESULTS, HTML_RESULTS, ENGLISH_RESULTS} from './data.js'

function App() {
  return (
    <>
      <Header pnLogo={pnLogo} batch_name = "Gen 11"/>

      <main className="scores-container">
        <TableScore course_name="JAVA_RESULTS" result={JAVA_RESULTS}/>
        <TableScore course_name="PYTHON_RESULTS" result={PYTHON_RESULTS}/>
        <TableScore course_name="HTML_RESULTS" result={HTML_RESULTS}/>
        <TableScore course_name="ENGLISH_RESULTS" result={ENGLISH_RESULTS}/>
      </main>
    </>
  );
}

export default App;
