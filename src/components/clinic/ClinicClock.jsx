import React, { Component } from 'react';

class ClinicClock extends Component {
  constructor(props) {
    super(props);
    this.state = { currentTime: new Date() };
    this.timerId = null;
  }

  componentDidMount() {
    console.log('ClinicClock monté');
    this.timerId = setInterval(() => {
      this.setState({ currentTime: new Date() });
    }, 1000);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.isNightShift !== this.props.isNightShift) {
      document.title = this.props.isNightShift
        ? 'TMedicare — Garde de Nuit'
        : 'TMedicare — Mode Jour';
    }
  }

  componentWillUnmount() {
    console.log('ClinicClock démonté');
    clearInterval(this.timerId);
  }

  render() {
    return (
      <div className="tm-clock-widget">
        <span>{this.state.currentTime.toLocaleTimeString('fr-FR')}</span>
      </div>
    );
  }
}

export default ClinicClock;