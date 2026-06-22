const re = new RegExp(/.*\./);
const reV6 = new RegExp(/[0-9a-fA-F]{1,4}:[0-9a-fA-F]{1,4}:[0-9a-fA-F]{1,4}:/);

function truncateIPv4 (ip: string) {
	const ret = ip.match(re);
	return ret && ret[0];
}

function truncateIPv6 (ip: string) {
	const ret = ip.match(reV6);
	return ret && ret[0] + ':';
}

export default function truncate (ip: string) {
	return truncateIPv4(ip) || truncateIPv6(ip);
}
