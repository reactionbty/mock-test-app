import {PageHeader} from "../../components/ui";
import {AuthForm} from "../../components/auth-form";
export default function Login(){return <div style={{maxWidth:480,margin:"auto"}}><PageHeader eyebrow="Your account" title="Welcome back" description="Sign in to your Testbank workspace."/><AuthForm mode="login"/></div>}
