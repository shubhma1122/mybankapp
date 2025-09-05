import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 5,
    duration: '150s',
};

export default function () {
    const loginPayload = JSON.stringify({
        email: 'admin@gmail.com',
        password: 'Admin@1234',
    });

    const loginHeaders = {
        'Content-Type': 'application/json',
    };

    console.log(`Login payload: ${loginPayload}`);

    const loginRes = http.post('https://nginx/api/auth/login', loginPayload, {
        headers: loginHeaders,
        insecureSkipTLSVerify: true, // Allows testing self-signed or local certs
    });

    console.log(`Login status: ${loginRes.status}`);
    console.log(`Login response body: ${loginRes.body}`);

    check(loginRes, {
        'login success': (res) => res.status === 201,
    });

    // Get access_token from cookies
    const accessTokenCookie = loginRes.cookies['access_token'][0].value;

    const res = http.get('https://nginx/api/api/v1/rule_configuration', {
        headers: {
            'Content-Type': 'application/json',
        },
        cookies: {
            access_token: accessTokenCookie,
        },
        insecureSkipTLSVerify: true,
    });

    console.log(`Rule Configuration status: ${res.status}`);
    console.log(`Rule Configuration response body: ${res.body}`);

    check(res, {
        'rule_configuration status is 200': (r) => r.status === 200,
    });

    sleep(1);
}
