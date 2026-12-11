import {PageHeader} from "../../components/ui";
import {AuthForm} from "../../components/auth-form";
import {requireUser} from "../../lib/auth";
export default async function Reset(){await requireUser();return <div style={{maxWidth:480,margin:"auto"}}><PageHeader eyebrow="Account recovery" title="Choose a new password"/><AuthForm mode="reset"/></div>}
