---
title: 架构选择：单体、模块化与微服务
date: 2024-01-15
tags: [架构设计, 单体, 微服务, 模块化]
description: 结合团队规模、业务复杂度与交付节奏，对比三种后端架构的优缺点与演进路径。
---

# 基于AOP实现的用户权限校验

<div class="article-header">
  <div class="article-meta">
    <span class="article-tag">架构设计</span>
    <span>📅 2024-01-15</span>
    <span>👀 2.9k</span>
    <span>⏱️ 10 分钟阅读</span>
  </div>
</div>


权限校验是系统安全的核心模块之一，用于确保用户只能访问其被授权的资源。传统的权限校验代码往往散落在业务逻辑中，导致代码冗余和耦合。AOP（面向切面编程）
提供了一种优雅的解决方案，通过切面拦截实现权限校验逻辑与业务逻辑的完全解耦。本文将详细介绍如何基于Spring AOP实现轻量级的用户权限校验。

## 一、AOP与权限校验的结合原理

AOP的核心思想是通过横切关注点（如权限校验、日志、事务）将代码逻辑分离到独立的模块中。在权限校验场景中，我们可以通过以下步骤实现：

## 二、实现步骤

1. 添加依赖（Spring Boot项目）

```xml
<!-- Spring AOP -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

2. 定义权限注解

```java

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface AuthCheck {

    /**
     * 必须有某个角色
     *
     * @return
     */
    String mustRole() default "";

}
```

3. 实现权限校验切面

```java

@Aspect
@Component
public class AuthInterceptor {

    @Resource
    private UserService userService;

    /**
     * 执行拦截
     *
     * @param joinPoint
     * @param authCheck
     * @return
     */
    @Around("@annotation(authCheck)")
    public Object doInterceptor(ProceedingJoinPoint joinPoint, AuthCheck authCheck) throws Throwable {
        String mustRole = authCheck.mustRole();
        RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
        HttpServletRequest request = ((ServletRequestAttributes) requestAttributes).getRequest();
        // 当前登录用户
        //        System.out.println(userService.getLoginUser(request));
        UserInfoVO loginUser = new UserInfoVO();
        loginUser = userService.getLoginUser(request);
        SystemRoleVO role = loginUser.getSystemRole();
        UserRoleEnum mustRoleEnum = UserRoleEnum.getEnumByValue(mustRole);
        // 不需要权限，放行
        if (mustRoleEnum == null) {
            return joinPoint.proceed();
        }
        // 必须有该权限才通过
        UserRoleEnum userRoleEnum = UserRoleEnum.getEnumByValue(role.getName());
        if (userRoleEnum == null) {
            throw new AssertionException(ErrorCode.NO_AUTH_ERROR);
        }
        // 如果被封号，直接拒绝
        if (UserRoleEnum.BAN.equals(userRoleEnum)) {
            throw new AssertionException(ErrorCode.NO_AUTH_ERROR);
        }
        // 必须有管理员权限
        if (UserRoleEnum.ADMIN.equals(mustRoleEnum)) {
            // 用户没有管理员权限，拒绝
            if (!UserRoleEnum.ADMIN.equals(userRoleEnum)) {
                throw new AssertionException(ErrorCode.NO_AUTH_ERROR);
            }
        }
        // 通过权限校验，放行
        return joinPoint.proceed();
    }

}
```

AssertionException 为自定义异常类处理全局异常处理

4. 在Controller中使用注解

```java
    /**
 * 删除接口信息
 *
 * @param  id 接口 id
 * @return 受影响的行数
 */
@DeleteMapping("/delete/{id}")
@AuthCheck(mustRole = "admin")
public BaseResponse<Object> deleteInterfaceInfo(@Valid @PathVariable("id") Integer id) {
    if (id == null) {
        return ResultUtil.error(ErrorCode.PARAMS_ERROR);
    }
    return ResultUtil.success(interfaceInfoService.deleteInterFaceInfo(id));
}
```
## 三、AOP权限校验的优缺点
### 优点
- 解耦性强：权限逻辑与业务代码完全分离。
- 灵活扩展：可自定义注解和校验规则，适配不同权限模型（RBAC、ABAC等）。
- 代码简洁：通过注解声明权限，开发效率高。

### 缺点
- 功能单一：仅实现权限拦截，需自行处理认证、加密等安全逻辑。
- 性能损耗：频繁的AOP拦截可能影响性能（可通过缓存优化）。

## 四、适用场景
- 中小型项目，权限规则简单。
- 已有认证体系（如JWT），仅需补充权限拦截。
- 需要快速实现轻量级权限控制。

<style scoped>
.article-header {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  padding-bottom: 0.25rem;
  border-bottom: 1px solid #f0f0f0;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 26px;
  font-size: 14px;
  color: #666;
  flex-wrap: wrap;
  row-gap: 12px;
}

.article-meta span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.article-tag {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

th {
  background: #f8f9fa;
  font-weight: 600;
  color: #333;
}

tr:hover {
  background: #f8f9fa;
}

code {
  /*background: rgba(66, 133, 244, 0.1);*/
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

blockquote {
  margin: 0.25rem 0 0.5rem;
  padding-left: 0.75rem;
  border-left: 2px solid #4285f4;
  color: #555;
}

pre {
  /*background: #f8f9fa;*/
  border-radius: 8px;
  padding: 1rem;
  overflow-x: auto;
  /*border-left: 4px solid #4285f4;*/
}
</style>