import { useMemberAccess } from '../context/useMemberAccess';

export default function GatedDetail({ guest, member, onUnlock }) {
  const { isMember } = useMemberAccess();
  if (isMember) return <MemberDetailView>{member}</MemberDetailView>;
  return <GuestDetailView onUnlock={onUnlock}>{guest}</GuestDetailView>;
}

export function GuestDetailView({ children, onUnlock }) {
  return (
    <div className="gated-detail gated-detail--guest">
      <div className="gated-detail-public">{children}</div>
      <div className="gated-detail-lock">
        <span>Member intelligence</span>
        <strong>Allocation margins, serials, provenance, service history, and reserve values are reserved for authenticated members.</strong>
        {onUnlock ? <button type="button" className="primary-button" onClick={onUnlock}>Create or sign in to view member file</button> : null}
      </div>
    </div>
  );
}

export function MemberDetailView({ children }) {
  return (
    <div className="gated-detail gated-detail--member">
      <span className="gated-detail-kicker">Member file</span>
      {children}
    </div>
  );
}
