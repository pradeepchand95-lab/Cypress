import { loginPage } from '../pages/loginPage';
import { myInfo } from '../pages/MyInfo';
 
 
describe('Login Tests', () => {
  it('User should log in successfully with valid credentials', () => {
    
    loginPage.visit();

    loginPage.enterUserName("Admin");
    loginPage.enterPassWord("admin123");
    loginPage.clickLoginButton();
    });
});