import {PageHeader} from "../../components/ui";
import {AuthForm} from "../../components/auth-form";
export default function Register(){return <div style={{maxWidth:480,margin:"auto"}}><PageHeader eyebrow="Your account" title="Create your account" description="Keep your preparation and progress in one place."/><AuthForm mode="register"/></div>}
