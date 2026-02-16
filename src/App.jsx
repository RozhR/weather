import './App.css'
import Info from './component/Info.jsx'
import Data from './component/Data.jsx'


function App() {


    return (
        <div className={'wrapper'}>
            <div className={'main'}>
                <div className={'container'}>
                    <div className={'row'}>
                        <div className={'col-sm-5 info'}>
                            <Info/>
                        </div>
                        <div className={'col-sm-7 form'}>
                            <Data/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default App