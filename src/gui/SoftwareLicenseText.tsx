import agplLicenseText from "../../LICENSE?raw";

export default function SoftwareLicenseText() {
	return (
		<pre className="license-dialog__text" lang="en" dir="ltr">
			{agplLicenseText}
		</pre>
	);
}
