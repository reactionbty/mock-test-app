import {PageHeader} from "../../components/ui";
import {AuthForm} from "../../components/auth-form";
export default function Forgot(){return <div style={{maxWidth:480,margin:"auto"}}><PageHeader eyebrow="Account recovery" title="Reset your password"/><AuthForm mode="forgot"/></div>}
