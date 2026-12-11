import { test } from '@test';
import { AuthUtils } from '@utils/auth';
import { FileSystemUtils } from '@utils/file-system-utils';
import { Utils } from '@utils/utils';

test.describe.configure({ mode: 'serial' });

test('Booker authentication', async ({ request }) => {
  const authFilePath = AuthUtils.getAuthFilePath();

  test.skip(
    !process.env.CI && FileSystemUtils.doesPathExist(authFilePath),
    'Skipping authentication (session is valid for 10 minutes)'
  );
  
  await AuthUtils.authenticate(request);
});

/* 
test('Setting up BUILD_ID, BOOKER_API_TOKEN', async ({}) => {
  process.env.BUILD_ID ||= `${process.env.CI ? 'CI_' : ''}${Utils.getCurrentDateTime()}`;
  
  const bookerAuthSession = JSON.parse(
    FileSystemUtils.readFile(AuthUtils.getAuthFilePath()) as string
  );
  process.env.API_TOKEN = bookerAuthSession.token;

  console.log(process.env.API_TOKEN);
  console.log(bookerAuthSession.token);
});
**/

test('Setting up BUILD_ID, BOOKER_API_TOKEN', async () => {
  const authFilePath = AuthUtils.getAuthFilePath();
  const authFileContent = FileSystemUtils.readFile(authFilePath);

  console.log('Auth file path:', authFilePath);
  console.log('Auth file content:', authFileContent);

  const bookerAuthSession = JSON.parse(authFileContent as string);

  console.log('Parsed auth session:', bookerAuthSession);
  console.log('Session token:', bookerAuthSession.token);

  process.env.BUILD_ID ||= `${process.env.CI ? 'CI_' : ''}${Utils.getCurrentDateTime()}`;
  process.env.API_TOKEN = bookerAuthSession.token;

  console.log('API_TOKEN:', process.env.API_TOKEN);
});
