export default function TableScore({course_name, result}){
    const scoresArray = result.map((stu) => stu.score);
    return(
        <div>
            <div class="scores">
            <h1>{course_name}</h1>

            <table>
                <thead>
                <tr>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>Score</th>
                </tr>
                </thead>
                <tbody>
                    {result.map ((stu, i) => 
                        <tr  key={i}>
                            <td>{stu.firstName}</td>
                            <td>{stu.lastName}</td>
                            <td className = {stu.score < 50 ? "warning" : "pass"}>{stu.score}</td>
                        </tr>
                    )}
                </tbody>
            </table>
                <div className="Statistic_container">
                    <Statistic score={scoresArray} />
                </div>
            </div>
        </div>
    );
}

function Statistic({score}){
    return(
        <div className="state">
            <div className="item">Average <span>{(getAverage(score)).toFixed(2)}</span></div>
            <div className="item">Min <span>{getMin(score)}</span></div>
            <div className="item">Max <span>{getMax(score)}</span></div>
        </div>
    );
}

const getAverage = (array) => array.length ? array.reduce((a, b) => a + b) / array.length : 0;

const getMax = (array) => { return Math.max(...array); };

const getMin = (array) => { return Math.min(...array); };