import React, { useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import { createWeeklyReport } from '../../api/reports.api'
import { useNavigate } from 'react-router-dom'

const emptyCompleted = { serialNo: 1, projectMisc: '', activity: '', plannedDate: '', actualDate: '', deliverables: '' }
const emptyTraining = { serialNo: 1, trainingName: '', courseModule: '', hours: '' }
const emptyNext = { serialNo: 1, projectTraining: '', activity: '', plannedDate: '', leadLagNew: '' }

export default function SubmitReport(){
  const [weekStartDate, setWeekStartDate] = useState('')
  const [completed, setCompleted] = useState([ {...emptyCompleted} ])
  const [training, setTraining] = useState([ {...emptyTraining} ])
  const [nextPlans, setNextPlans] = useState([ {...emptyNext} ])
  const [personalLeaveText, setPersonalLeaveText] = useState('')
  const [feedbackText, setFeedbackText] = useState('')
  const [criticalIssuesText, setCriticalIssuesText] = useState('')
  const navigate = useNavigate()

  const addCompleted = () => { if (completed.length < 5) setCompleted([...completed, {...emptyCompleted, serialNo: completed.length+1}]) }
  const removeCompleted = (i) => setCompleted(completed.filter((_,idx)=>idx!==i))

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      weekStartDate,
      weekEndDate: weekStartDate || null,
      personalLeaveText,
      feedbackText,
      criticalIssuesText,
      completedActivities: completed,
      trainingActivities: training,
      nextWeekPlans: nextPlans
    };
    try {
      // For demo we won't call backend; uncomment to use real API
      // const res = await createWeeklyReport(payload);
      console.log('Payload', payload);
      alert('Report submitted (demo). Check console.');
      navigate('/employee');
    } catch (err) {
      console.error(err);
      alert('Error submitting');
    }
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3>Submit Weekly Report</h3>
        <form onSubmit={submit} className="mt-3">
          <div className="mb-3">
            <label className="form-label">Week Start Date (Monday)</label>
            <input type="date" className="form-control" value={weekStartDate} onChange={e=>setWeekStartDate(e.target.value)} required />
          </div>

          <h5>Completed & Pending Activities (max 5)</h5>
          {completed.map((row, idx) => (
            <div className="card mb-2" key={idx}>
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <h6>Row {idx+1}</h6>
                  <div>
                    {completed.length>1 && <button type="button" className="btn btn-sm btn-danger me-2" onClick={()=>removeCompleted(idx)}>Remove</button>}
                    {idx===completed.length-1 && completed.length<5 && <button type="button" className="btn btn-sm btn-secondary" onClick={addCompleted}>Add</button>}
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-md-4 mb-2">
                    <input className="form-control" placeholder="Project / Misc" value={row.projectMisc} onChange={e=>{ const arr=[...completed]; arr[idx].projectMisc=e.target.value; setCompleted(arr); }} />
                  </div>
                  <div className="col-md-4 mb-2">
                    <input className="form-control" placeholder="Activity" value={row.activity} onChange={e=>{ const arr=[...completed]; arr[idx].activity=e.target.value; setCompleted(arr); }} />
                  </div>
                  <div className="col-md-4 mb-2">
                    <input type="date" className="form-control" value={row.plannedDate} onChange={e=>{ const arr=[...completed]; arr[idx].plannedDate=e.target.value; setCompleted(arr); }} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <input type="date" className="form-control" placeholder="Actual Date" value={row.actualDate} onChange={e=>{ const arr=[...completed]; arr[idx].actualDate=e.target.value; setCompleted(arr); }} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <input className="form-control" placeholder="Deliverables" value={row.deliverables} onChange={e=>{ const arr=[...completed]; arr[idx].deliverables=e.target.value; setCompleted(arr); }} />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <h5 className="mt-3">Training Activities</h5>
          {training.map((t, i)=>(<div className="row mb-2" key={i}>
            <div className="col-md-4"><input className="form-control" placeholder="Training Name" value={t.trainingName} onChange={e=>{ const arr=[...training]; arr[i].trainingName=e.target.value; setTraining(arr); }} /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Course & Module" value={t.courseModule} onChange={e=>{ const arr=[...training]; arr[i].courseModule=e.target.value; setTraining(arr); }} /></div>
            <div className="col-md-2"><input type="number" className="form-control" placeholder="Hours" value={t.hours} onChange={e=>{ const arr=[...training]; arr[i].hours=e.target.value; setTraining(arr); }} /></div>
          </div>))}

          <h5 className="mt-3">Next Week Plans (max 3)</h5>
          {nextPlans.map((n, i)=>(
            <div className="row mb-2" key={i}>
              <div className="col-md-4"><input className="form-control" placeholder="Project / Training" value={n.projectTraining} onChange={e=>{ const arr=[...nextPlans]; arr[i].projectTraining=e.target.value; setNextPlans(arr); }} /></div>
              <div className="col-md-4"><input className="form-control" placeholder="Activity" value={n.activity} onChange={e=>{ const arr=[...nextPlans]; arr[i].activity=e.target.value; setNextPlans(arr); }} /></div>
              <div className="col-md-2"><input type="date" className="form-control" value={n.plannedDate} onChange={e=>{ const arr=[...nextPlans]; arr[i].plannedDate=e.target.value; setNextPlans(arr); }} /></div>
              <div className="col-md-2"><input className="form-control" placeholder="Lead/Lag/New" value={n.leadLagNew} onChange={e=>{ const arr=[...nextPlans]; arr[i].leadLagNew=e.target.value; setNextPlans(arr); }} /></div>
            </div>
          ))}

          <div className="mb-3 mt-3">
            <label className="form-label">Personal Leave / Tour</label>
            <textarea className="form-control" rows="2" value={personalLeaveText} onChange={e=>setPersonalLeaveText(e.target.value)}></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Feedback / Discussion Points</label>
            <textarea className="form-control" rows="2" value={feedbackText} onChange={e=>setFeedbackText(e.target.value)}></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Critical Issues</label>
            <textarea className="form-control" rows="2" value={criticalIssuesText} onChange={e=>setCriticalIssuesText(e.target.value)}></textarea>
          </div>

          <button className="btn btn-success">Submit Report</button>
        </form>
      </div>
    </>
  )
}
