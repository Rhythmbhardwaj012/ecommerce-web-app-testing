export const credentials = {
  standardUser: process.env.STANDARD_USER || 'standard_user',
  lockedOutUser: process.env.LOCKED_OUT_USER || 'locked_out_user',
  problemUser: process.env.PROBLEM_USER || 'problem_user',
  performanceGlitchUser: process.env.PERFORMANCE_GLITCH_USER || 'performance_glitch_user',
  password: process.env.PASSWORD || 'secret_sauce',
  invalidUser: 'invalid_user',
  invalidPassword: 'wrong_password'
};
