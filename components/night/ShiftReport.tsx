import { rooms } from "@/data/rooms";

export default function ShiftReport({ onClose }: { onClose: () => void }) {
  return (
    <div className="paper">
      <h2 id="job-title" tabIndex={-1}>Shift report</h2>
      <p>Six rooms checked. This is what the real projects found.</p>
      <table>
        <tbody>
          {rooms.map(({ key, label, fact }) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              <td>{fact}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Looking for someone who checks things like this? I&apos;m open to internships, research and technical roles.</p>
      <div className="row">
        <a href="mailto:jashjivani999@gmail.com" className="btn dark">Email me</a>
        <a href="/resume/jash-jivani-resume.pdf" target="_blank" rel="noreferrer noopener" className="btn">Open resume</a>
        <button type="button" className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
