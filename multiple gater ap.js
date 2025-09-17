import React from "react"
import ReactDOM from "react-dom"
class mystyling extends React.Component{
    render(){
        return(
            <form>
                <div className="container">
                    <h1>
                        multiply
                    </h1>
                    <div className="form-group">
                        <label>Enter oprand 1</label>
                        <input type="number" id="num2"
                        ref={this.op2Ref}
                        placeholder="Enter oprand 2" />

                    </div>
                    <div>
                    <p ref={this.resultRef}></p>
                    </div>
                    <div>
                        <button type ="button" className="btn" onClick={
                            () => this.mysubmit ()}>multiply</button>
                    </div>
                </div>
            </form>
        );
    }
}
ReactDOM.render(<myform/>,document.getElementById("root"));