import {PageHeader,Notice,ActionLink} from "../../../components/ui";
export default function AuthError(){return <><PageHeader eyebrow="Account" title="This link could not be verified"/><Notice>The link may be invalid or expired. Request a new email or sign in again.</Notice><div className="section"><ActionLink href="/login">Sign in</ActionLink></div></>}
