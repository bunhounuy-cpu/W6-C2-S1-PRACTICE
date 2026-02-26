export default function Header({pnLogo, batch_name}){
    return(
        <div>
            <header id="header">
                <img src={pnLogo} alt="PN Logo" />
                <h1>Students results for {batch_name}</h1>
            </header>
        </div>
    );
}