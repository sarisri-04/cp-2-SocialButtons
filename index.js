const Button = props => {
  //  Write your code here.
  const {text, className} = props
  return <button className={`button ${className}`}>{text}</button>
}

const element = (
  //  Write your code here.
  <div className='app-container'>
    <div className='bg-image'>
      <div className='content'>
        <h1 className='heading'>Social Buttons</h1>
        <div className='buttons-container'>
          <Button text='Like' className='button yellow-button' />
          <Button text='Comment' className='button white-button' />
          <Button text='Share' className='button blue-button' />
        </div>
      </div>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
